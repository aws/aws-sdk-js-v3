// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListIngestionStreamsRequest, ListIngestionStreamsResponse } from "../models/models_1";
import { ListIngestionStreams$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListIngestionStreamsCommand}.
 */
export interface ListIngestionStreamsCommandInput extends ListIngestionStreamsRequest {}
/**
 * @public
 *
 * The output of {@link ListIngestionStreamsCommand}.
 */
export interface ListIngestionStreamsCommandOutput extends ListIngestionStreamsResponse, __MetadataBearer {}

/**
 * <p>Returns a list of ingestion streams in a domain.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { OpenSearchClient, ListIngestionStreamsCommand } from "@aws-sdk/client-opensearch"; // ES Modules import
 * // const { OpenSearchClient, ListIngestionStreamsCommand } = require("@aws-sdk/client-opensearch"); // CommonJS import
 * // import type { OpenSearchClientConfig } from "@aws-sdk/client-opensearch";
 * const config = {}; // type is OpenSearchClientConfig
 * const client = new OpenSearchClient(config);
 * const input = { // ListIngestionStreamsRequest
 *   DomainName: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListIngestionStreamsCommand(input);
 * const response = await client.send(command);
 * // { // ListIngestionStreamsResponse
 * //   IngestionStreamSummaries: [ // IngestionStreamSummaries
 * //     { // IngestionStreamSummary
 * //       IngestionStreamId: "STRING_VALUE",
 * //       Arn: "STRING_VALUE",
 * //       IngestionStreamName: "STRING_VALUE",
 * //       IndexName: "STRING_VALUE",
 * //       Status: "CREATING" || "ACTIVE" || "DELETING" || "DELETED" || "CREATE_FAILED" || "DELETE_FAILED",
 * //       CreatedAt: new Date("TIMESTAMP"),
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListIngestionStreamsCommandInput - {@link ListIngestionStreamsCommandInput}
 * @returns {@link ListIngestionStreamsCommandOutput}
 * @see {@link ListIngestionStreamsCommandInput} for command's `input` shape.
 * @see {@link ListIngestionStreamsCommandOutput} for command's `response` shape.
 * @see {@link OpenSearchClientResolvedConfig | config} for OpenSearchClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>An error occurred because you don't have permissions to access the resource.</p>
 *
 * @throws {@link DisabledOperationException} (client fault)
 *  <p>An error occured because the client wanted to access an unsupported operation.</p>
 *
 * @throws {@link InternalException} (server fault)
 *  <p>Request processing failed because of an unknown error, exception, or internal failure.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>An exception for accessing or deleting a resource that doesn't exist.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling. Reduce the frequency of your requests and try again.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>An exception for accessing or deleting a resource that doesn't exist.</p>
 *
 * @throws {@link OpenSearchServiceException}
 * <p>Base exception class for all service exceptions from OpenSearch service.</p>
 *
 *
 * @public
 */
export class ListIngestionStreamsCommand extends command<ListIngestionStreamsCommandInput, ListIngestionStreamsCommandOutput>(
  _ep0,
  _mw0,
  "ListIngestionStreams",
  ListIngestionStreams$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListIngestionStreamsRequest;
      output: ListIngestionStreamsResponse;
    };
    sdk: {
      input: ListIngestionStreamsCommandInput;
      output: ListIngestionStreamsCommandOutput;
    };
  };
}
