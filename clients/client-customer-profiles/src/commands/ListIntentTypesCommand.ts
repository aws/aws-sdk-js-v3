// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListIntentTypesRequest, ListIntentTypesResponse } from "../models/models_1";
import { ListIntentTypes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListIntentTypesCommand}.
 */
export interface ListIntentTypesCommandInput extends ListIntentTypesRequest {}
/**
 * @public
 *
 * The output of {@link ListIntentTypesCommand}.
 */
export interface ListIntentTypesCommandOutput extends ListIntentTypesResponse, __MetadataBearer {}

/**
 * Returns the Predictive Intent types that you can enable in an intent definition, grouped by intent domain.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CustomerProfilesClient, ListIntentTypesCommand } from "@aws-sdk/client-customer-profiles"; // ES Modules import
 * // const { CustomerProfilesClient, ListIntentTypesCommand } = require("@aws-sdk/client-customer-profiles"); // CommonJS import
 * // import type { CustomerProfilesClientConfig } from "@aws-sdk/client-customer-profiles";
 * const config = {}; // type is CustomerProfilesClientConfig
 * const client = new CustomerProfilesClient(config);
 * const input = { // ListIntentTypesRequest
 *   IntentDomain: "DEFAULT",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListIntentTypesCommand(input);
 * const response = await client.send(command);
 * // { // ListIntentTypesResponse
 * //   Items: [ // IntentTypeGroupList // required
 * //     { // IntentTypeGroup
 * //       IntentDomain: "DEFAULT", // required
 * //       Types: [ // IntentTypeInfoList // required
 * //         { // IntentTypeInfo
 * //           IntentType: "PRICE_SENSITIVITY" || "WEB_SESSION_SUMMARY" || "UPGRADE_UPSELL_PROPENSITY" || "LAST_SEARCH_INTENT", // required
 * //           Description: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListIntentTypesCommandInput - {@link ListIntentTypesCommandInput}
 * @returns {@link ListIntentTypesCommandOutput}
 * @see {@link ListIntentTypesCommandInput} for command's `input` shape.
 * @see {@link ListIntentTypesCommandOutput} for command's `response` shape.
 * @see {@link CustomerProfilesClientResolvedConfig | config} for CustomerProfilesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal service error occurred.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * You exceeded the maximum number of requests.
 *
 * @throws {@link CustomerProfilesServiceException}
 *
 * Base exception class for all service exceptions from CustomerProfiles service.
 *
 * @public
 */
export class ListIntentTypesCommand extends command<ListIntentTypesCommandInput, ListIntentTypesCommandOutput>(
  _ep0,
  _mw0,
  "ListIntentTypes",
  ListIntentTypes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListIntentTypesRequest;
      output: ListIntentTypesResponse;
    };
    sdk: {
      input: ListIntentTypesCommandInput;
      output: ListIntentTypesCommandOutput;
    };
  };
}
