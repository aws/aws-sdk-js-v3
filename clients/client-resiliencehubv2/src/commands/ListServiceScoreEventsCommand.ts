// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListServiceScoreEventsRequest, ListServiceScoreEventsResponse } from "../models/models_0";
import { ListServiceScoreEvents$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListServiceScoreEventsCommand}.
 */
export interface ListServiceScoreEventsCommandInput extends ListServiceScoreEventsRequest {}
/**
 * @public
 *
 * The output of {@link ListServiceScoreEventsCommand}.
 */
export interface ListServiceScoreEventsCommandOutput extends ListServiceScoreEventsResponse, __MetadataBearer {}

/**
 * <p>Lists score events for a service.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Resiliencehubv2Client, ListServiceScoreEventsCommand } from "@aws-sdk/client-resiliencehubv2"; // ES Modules import
 * // const { Resiliencehubv2Client, ListServiceScoreEventsCommand } = require("@aws-sdk/client-resiliencehubv2"); // CommonJS import
 * // import type { Resiliencehubv2ClientConfig } from "@aws-sdk/client-resiliencehubv2";
 * const config = {}; // type is Resiliencehubv2ClientConfig
 * const client = new Resiliencehubv2Client(config);
 * const input = { // ListServiceScoreEventsRequest
 *   serviceArn: "STRING_VALUE", // required
 *   startTime: new Date("TIMESTAMP"),
 *   endTime: new Date("TIMESTAMP"),
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListServiceScoreEventsCommand(input);
 * const response = await client.send(command);
 * // { // ListServiceScoreEventsResponse
 * //   events: [ // ServiceScoreEventList // required
 * //     { // ServiceScoreEvent
 * //       eventId: "STRING_VALUE", // required
 * //       timestamp: new Date("TIMESTAMP"), // required
 * //       serviceArn: "STRING_VALUE", // required
 * //       eventType: "FAILURE_MODE_ASSESSMENT_COMPLETED" || "FAILURE_MODE_FINDING_CHANGED" || "TEST_RUN_COMPLETED" || "FAILURE_MODE_ASSESSMENT_RECENCY_THRESHOLD_CROSSED" || "SCORING_CONFIGURATION_CHANGED", // required
 * //       oldScore: Number("double"),
 * //       newScore: Number("double"),
 * //       band: "GOOD" || "FAIR" || "NEEDS_ATTENTION",
 * //       eventDetails: { // ServiceScoreEventDetails
 * //         title: "STRING_VALUE", // required
 * //         description: "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListServiceScoreEventsCommandInput - {@link ListServiceScoreEventsCommandInput}
 * @returns {@link ListServiceScoreEventsCommandOutput}
 * @see {@link ListServiceScoreEventsCommandInput} for command's `input` shape.
 * @see {@link ListServiceScoreEventsCommandOutput} for command's `response` shape.
 * @see {@link Resiliencehubv2ClientResolvedConfig | config} for Resiliencehubv2Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>Access denied — caller lacks required permissions.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>Internal service error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>Resource not found.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>Validation error — invalid input parameters.</p>
 *
 * @throws {@link Resiliencehubv2ServiceException}
 * <p>Base exception class for all service exceptions from Resiliencehubv2 service.</p>
 *
 *
 * @public
 */
export class ListServiceScoreEventsCommand extends command<ListServiceScoreEventsCommandInput, ListServiceScoreEventsCommandOutput>(
  _ep0,
  _mw0,
  "ListServiceScoreEvents",
  ListServiceScoreEvents$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListServiceScoreEventsRequest;
      output: ListServiceScoreEventsResponse;
    };
    sdk: {
      input: ListServiceScoreEventsCommandInput;
      output: ListServiceScoreEventsCommandOutput;
    };
  };
}
