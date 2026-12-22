// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAnalyticsWidgetsRequest, ListAnalyticsWidgetsResponse } from "../models/models_2";
import { ListAnalyticsWidgets$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAnalyticsWidgetsCommand}.
 */
export interface ListAnalyticsWidgetsCommandInput extends ListAnalyticsWidgetsRequest {}
/**
 * @public
 *
 * The output of {@link ListAnalyticsWidgetsCommand}.
 */
export interface ListAnalyticsWidgetsCommandOutput extends ListAnalyticsWidgetsResponse, __MetadataBearer {}

/**
 * Retrieves a paginated list of analytics widget summaries for the specified Connect Customer instance. Use pagination to ensure that the
 * operation returns quickly and successfully.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, ListAnalyticsWidgetsCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, ListAnalyticsWidgetsCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // ListAnalyticsWidgetsRequest
 *   InstanceId: "STRING_VALUE", // required
 *   Type: "CUSTOMER_MANAGED" || "AWS_MANAGED",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListAnalyticsWidgetsCommand(input);
 * const response = await client.send(command);
 * // { // ListAnalyticsWidgetsResponse
 * //   WidgetSummaryList: [ // AnalyticsWidgetSummaryList // required
 * //     { // AnalyticsWidgetSummary
 * //       Arn: "STRING_VALUE", // required
 * //       Id: "STRING_VALUE", // required
 * //       Name: "STRING_VALUE", // required
 * //       Status: "PUBLISHED" || "SAVED", // required
 * //       Type: "CUSTOMER_MANAGED" || "AWS_MANAGED", // required
 * //       LastModifiedRegion: "STRING_VALUE",
 * //       LastModifiedTime: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAnalyticsWidgetsCommandInput - {@link ListAnalyticsWidgetsCommandInput}
 * @returns {@link ListAnalyticsWidgetsCommandOutput}
 * @see {@link ListAnalyticsWidgetsCommandInput} for command's `input` shape.
 * @see {@link ListAnalyticsWidgetsCommandOutput} for command's `response` shape.
 * @see {@link ConnectClientResolvedConfig | config} for ConnectClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link InternalServiceException} (server fault)
 *
 * Request processing failed because of an error or failure with the service.
 *
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The request is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The throttling limit has been exceeded.
 *
 * @throws {@link ConnectServiceException}
 *
 * Base exception class for all service exceptions from Connect service.
 *
 * @public
 */
export class ListAnalyticsWidgetsCommand extends command<ListAnalyticsWidgetsCommandInput, ListAnalyticsWidgetsCommandOutput>(
  _ep0,
  _mw0,
  "ListAnalyticsWidgets",
  ListAnalyticsWidgets$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAnalyticsWidgetsRequest;
      output: ListAnalyticsWidgetsResponse;
    };
    sdk: {
      input: ListAnalyticsWidgetsCommandInput;
      output: ListAnalyticsWidgetsCommandOutput;
    };
  };
}
