// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListNetworkConnectorsRequest, ListNetworkConnectorsResponse } from "../models/models_0";
import { ListNetworkConnectors$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListNetworkConnectorsCommand}.
 */
export interface ListNetworkConnectorsCommandInput extends ListNetworkConnectorsRequest {}
/**
 * @public
 *
 * The output of {@link ListNetworkConnectorsCommand}.
 */
export interface ListNetworkConnectorsCommandOutput extends ListNetworkConnectorsResponse, __MetadataBearer {}

/**
 * <p>Returns a list of the network connectors.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListNetworkConnectorsCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListNetworkConnectorsCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListNetworkConnectorsRequest
 *   StatusFilter: "CREATING" || "ACTIVE" || "CREATE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DELETING" || "DELETE_FAILED",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListNetworkConnectorsCommand(input);
 * const response = await client.send(command);
 * // { // ListNetworkConnectorsResponse
 * //   NetworkConnectors: [ // NetworkConnectorSummaryList // required
 * //     { // NetworkConnectorSummary
 * //       NetworkConnectorName: "STRING_VALUE", // required
 * //       NetworkConnectorArn: "STRING_VALUE", // required
 * //       Status: "CREATING" || "ACTIVE" || "CREATE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DELETING" || "DELETE_FAILED", // required
 * //       StatusReason: "STRING_VALUE",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListNetworkConnectorsCommandInput - {@link ListNetworkConnectorsCommandInput}
 * @returns {@link ListNetworkConnectorsCommandOutput}
 * @see {@link ListNetworkConnectorsCommandInput} for command's `input` shape.
 * @see {@link ListNetworkConnectorsCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class ListNetworkConnectorsCommand extends command<ListNetworkConnectorsCommandInput, ListNetworkConnectorsCommandOutput>(
  _ep0,
  _mw0,
  "ListNetworkConnectors",
  ListNetworkConnectors$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListNetworkConnectorsRequest;
      output: ListNetworkConnectorsResponse;
    };
    sdk: {
      input: ListNetworkConnectorsCommandInput;
      output: ListNetworkConnectorsCommandOutput;
    };
  };
}
