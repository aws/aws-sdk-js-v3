// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListLookupsRequest, ListLookupsResponse } from "../models/models_0";
import { ListLookups$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListLookupsCommand}.
 */
export interface ListLookupsCommandInput extends ListLookupsRequest {}
/**
 * @public
 *
 * The output of {@link ListLookupsCommand}.
 */
export interface ListLookupsCommandOutput extends ListLookupsResponse, __MetadataBearer {}

/**
 * Lists the lookup tables in the caller's account and Region.
 *
 * Returns a summary for each table. Content is not included.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, ListLookupsCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, ListLookupsCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // ListLookupsRequest
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListLookupsCommand(input);
 * const response = await client.send(command);
 * // { // ListLookupsResponse
 * //   items: [ // LookupSummaryList // required
 * //     { // LookupSummary
 * //       name: "STRING_VALUE", // required
 * //       arn: "STRING_VALUE", // required
 * //       description: "STRING_VALUE",
 * //       columns: [ // LookupColumnList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       rowCount: Number("long"), // required
 * //       sizeBytes: Number("long"), // required
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListLookupsCommandInput - {@link ListLookupsCommandInput}
 * @returns {@link ListLookupsCommandOutput}
 * @see {@link ListLookupsCommandInput} for command's `input` shape.
 * @see {@link ListLookupsCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled due to exceeding the allowed request rate.
 *
 * @throws {@link ValidationException} (client fault)
 *  A parameter is specified incorrectly.
 *
 * @throws {@link CloudWatchOmniServiceException}
 * <p>Base exception class for all service exceptions from CloudWatchOmni service.</p>
 *
 *
 * @example List the lookup tables in an account and Region
 * ```javascript
 * // The following example returns a page of lookup table summaries. Content is not included. A nextToken is returned when more results are available. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   maxResults: 10
 * };
 * const command = new ListLookupsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       arn: "arn:aws:cloudwatch:us-east-1:123456789012:lookup/service_owners/3k7f2m9qx4pd8w1n6v0b5j2tz",
 *       columns: [
 *         "service",
 *         "team",
 *         "oncall"
 *       ],
 *       createdAt: "2026-09-16T14:22:31Z",
 *       description: "Owning team per service",
 *       name: "service_owners",
 *       rowCount: 42,
 *       sizeBytes: 2048,
 *       updatedAt: "2026-10-20T14:22:31Z"
 *     }
 *   ],
 *   nextToken: "eyJvZmZzZXQiOjEwfQ=="
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListLookupsCommand extends command<ListLookupsCommandInput, ListLookupsCommandOutput>(
  _ep0,
  _mw0,
  "ListLookups",
  ListLookups$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListLookupsRequest;
      output: ListLookupsResponse;
    };
    sdk: {
      input: ListLookupsCommandInput;
      output: ListLookupsCommandOutput;
    };
  };
}
