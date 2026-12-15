// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListIntegrationConnectionsRequest, ListIntegrationConnectionsResponse } from "../models/models_0";
import { ListIntegrationConnections$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListIntegrationConnectionsCommand}.
 */
export interface ListIntegrationConnectionsCommandInput extends ListIntegrationConnectionsRequest {}
/**
 * @public
 *
 * The output of {@link ListIntegrationConnectionsCommand}.
 */
export interface ListIntegrationConnectionsCommandOutput extends ListIntegrationConnectionsResponse, __MetadataBearer {}

/**
 * Returns a list of the integration connections.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListIntegrationConnectionsCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListIntegrationConnectionsCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListIntegrationConnectionsRequest
 *   IntegrationArn: "STRING_VALUE",
 *   EnvironmentArn: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListIntegrationConnectionsCommand(input);
 * const response = await client.send(command);
 * // { // ListIntegrationConnectionsResponse
 * //   IntegrationConnections: [ // IntegrationConnectionSummaryList // required
 * //     { // IntegrationConnectionSummary
 * //       ConnectionId: "STRING_VALUE", // required
 * //       IntegrationName: "STRING_VALUE", // required
 * //       IntegrationArn: "STRING_VALUE", // required
 * //       EnvironmentArn: "STRING_VALUE", // required
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListIntegrationConnectionsCommandInput - {@link ListIntegrationConnectionsCommandInput}
 * @returns {@link ListIntegrationConnectionsCommandOutput}
 * @see {@link ListIntegrationConnectionsCommandInput} for command's `input` shape.
 * @see {@link ListIntegrationConnectionsCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal error occurred. Retry the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the request rate exceeds the allowed limit.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request contains invalid parameters or is otherwise malformed.
 *
 * @throws {@link AmplifyGen3ServiceException}
 *
 * Base exception class for all service exceptions from AmplifyGen3 service.
 *
 * @public
 */
export class ListIntegrationConnectionsCommand extends command<ListIntegrationConnectionsCommandInput, ListIntegrationConnectionsCommandOutput>(
  _ep0,
  _mw0,
  "ListIntegrationConnections",
  ListIntegrationConnections$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListIntegrationConnectionsRequest;
      output: ListIntegrationConnectionsResponse;
    };
    sdk: {
      input: ListIntegrationConnectionsCommandInput;
      output: ListIntegrationConnectionsCommandOutput;
    };
  };
}
