// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListEventTriggersRequest } from "../models/models_0";
import type { ListEventTriggersResponse } from "../models/models_1";
import { ListEventTriggers$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListEventTriggersCommand}.
 */
export interface ListEventTriggersCommandInput extends ListEventTriggersRequest {}
/**
 * @public
 *
 * The output of {@link ListEventTriggersCommand}.
 */
export interface ListEventTriggersCommandOutput extends ListEventTriggersResponse, __MetadataBearer {}

/**
 * List all Event Triggers under a domain.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CustomerProfilesClient, ListEventTriggersCommand } from "@aws-sdk/client-customer-profiles"; // ES Modules import
 * // const { CustomerProfilesClient, ListEventTriggersCommand } = require("@aws-sdk/client-customer-profiles"); // CommonJS import
 * // import type { CustomerProfilesClientConfig } from "@aws-sdk/client-customer-profiles";
 * const config = {}; // type is CustomerProfilesClientConfig
 * const client = new CustomerProfilesClient(config);
 * const input = { // ListEventTriggersRequest
 *   DomainName: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 * };
 * const command = new ListEventTriggersCommand(input);
 * const response = await client.send(command);
 * // { // ListEventTriggersResponse
 * //   Items: [ // EventTriggerSummaryList
 * //     { // EventTriggerSummaryItem
 * //       ObjectTypeName: "STRING_VALUE",
 * //       EventTriggerName: "STRING_VALUE",
 * //       Description: "STRING_VALUE",
 * //       CreatedAt: new Date("TIMESTAMP"),
 * //       LastUpdatedAt: new Date("TIMESTAMP"),
 * //       Tags: { // TagMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListEventTriggersCommandInput - {@link ListEventTriggersCommandInput}
 * @returns {@link ListEventTriggersCommandOutput}
 * @see {@link ListEventTriggersCommandInput} for command's `input` shape.
 * @see {@link ListEventTriggersCommandOutput} for command's `response` shape.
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
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource does not exist, or access was denied.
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
export class ListEventTriggersCommand extends command<ListEventTriggersCommandInput, ListEventTriggersCommandOutput>(
  _ep0,
  _mw0,
  "ListEventTriggers",
  ListEventTriggers$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListEventTriggersRequest;
      output: ListEventTriggersResponse;
    };
    sdk: {
      input: ListEventTriggersCommandInput;
      output: ListEventTriggersCommandOutput;
    };
  };
}
