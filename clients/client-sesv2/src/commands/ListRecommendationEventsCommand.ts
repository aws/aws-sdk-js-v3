// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListRecommendationEventsRequest, ListRecommendationEventsResponse } from "../models/models_0";
import { ListRecommendationEvents$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListRecommendationEventsCommand}.
 */
export interface ListRecommendationEventsCommandInput extends ListRecommendationEventsRequest {}
/**
 * @public
 *
 * The output of {@link ListRecommendationEventsCommand}.
 */
export interface ListRecommendationEventsCommandOutput extends ListRecommendationEventsResponse, __MetadataBearer {}

/**
 * Lists the history of a recommendation in your Amazon SES account in the current Amazon Web Services Region: what Amazon SES observed,
 * each decision and change, and what Amazon SES observed after a change.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SESv2Client, ListRecommendationEventsCommand } from "@aws-sdk/client-sesv2"; // ES Modules import
 * // const { SESv2Client, ListRecommendationEventsCommand } = require("@aws-sdk/client-sesv2"); // CommonJS import
 * // import type { SESv2ClientConfig } from "@aws-sdk/client-sesv2";
 * const config = {}; // type is SESv2ClientConfig
 * const client = new SESv2Client(config);
 * const input = { // ListRecommendationEventsRequest
 *   RecommendationId: "STRING_VALUE", // required
 *   Type: "EVIDENCE" || "ACTION" || "OUTCOME",
 *   SortOrder: "ASCENDING" || "DESCENDING",
 *   NextToken: "STRING_VALUE",
 *   PageSize: Number("int"),
 * };
 * const command = new ListRecommendationEventsCommand(input);
 * const response = await client.send(command);
 * // { // ListRecommendationEventsResponse
 * //   Events: [ // RecommendationEventList // required
 * //     { // RecommendationEvent
 * //       EventId: "STRING_VALUE", // required
 * //       Type: "EVIDENCE" || "ACTION" || "OUTCOME", // required
 * //       Timestamp: new Date("TIMESTAMP"), // required
 * //       Description: "STRING_VALUE", // required
 * //       Metadata: { // RecommendationEventMetadata
 * //         "<keys>": [ // RecommendationEventMetadataValues
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListRecommendationEventsCommandInput - {@link ListRecommendationEventsCommandInput}
 * @returns {@link ListRecommendationEventsCommandOutput}
 * @see {@link ListRecommendationEventsCommandInput} for command's `input` shape.
 * @see {@link ListRecommendationEventsCommandOutput} for command's `response` shape.
 * @see {@link SESv2ClientResolvedConfig | config} for SESv2Client's `config` shape.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The input you provided is invalid.
 *
 * @throws {@link InternalServiceErrorException} (server fault)
 *
 * The request couldn't be processed because an error occurred with the Amazon SES API v2.
 *
 * @throws {@link NotFoundException} (client fault)
 *
 * The resource you attempted to access doesn't exist.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * Too many requests have been made to the operation.
 *
 * @throws {@link SESv2ServiceException}
 *
 * Base exception class for all service exceptions from SESv2 service.
 *
 * @public
 */
export class ListRecommendationEventsCommand extends command<ListRecommendationEventsCommandInput, ListRecommendationEventsCommandOutput>(
  _ep0,
  _mw0,
  "ListRecommendationEvents",
  ListRecommendationEvents$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListRecommendationEventsRequest;
      output: ListRecommendationEventsResponse;
    };
    sdk: {
      input: ListRecommendationEventsCommandInput;
      output: ListRecommendationEventsCommandOutput;
    };
  };
}
