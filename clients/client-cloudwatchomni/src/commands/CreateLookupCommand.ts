// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateLookupRequest, CreateLookupResponse } from "../models/models_0";
import { CreateLookup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateLookupCommand}.
 */
export interface CreateLookupCommandInput extends CreateLookupRequest {}
/**
 * @public
 *
 * The output of {@link CreateLookupCommand}.
 */
export interface CreateLookupCommandOutput extends CreateLookupResponse, __MetadataBearer {}

/**
 * Creates a lookup table from CSV content.
 *
 * A lookup table is a named set of rows that telemetry queries can join
 * against. Every column is stored as a string. Lookup table names must be
 * unique within the account and Region.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, CreateLookupCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, CreateLookupCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // CreateLookupRequest
 *   name: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   body: "STRING_VALUE",
 *   queryId: "STRING_VALUE",
 *   kmsKeyArn: "STRING_VALUE",
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new CreateLookupCommand(input);
 * const response = await client.send(command);
 * // { // CreateLookupResponse
 * //   arn: "STRING_VALUE", // required
 * //   createdAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param CreateLookupCommandInput - {@link CreateLookupCommandInput}
 * @returns {@link CreateLookupCommandOutput}
 * @see {@link CreateLookupCommandInput} for command's `input` shape.
 * @see {@link CreateLookupCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The operation could not be completed because of a conflict with the current
 * state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  A service quota was exceeded.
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
 * @example Create a lookup table
 * ```javascript
 * // The following example creates a lookup table from CSV content. The first CSV record is the header and supplies the column names. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   body: "service,team
 * checkout,payments
 * search,discovery
 * ",
 *   clientToken: "3f2a9c1e-7b04-4d8a-9e15-6c2b8d0f4a73",
 *   description: "Owning team per service",
 *   name: "service_owners",
 *   tags: {
 *     Team: "observability"
 *   }
 * };
 * const command = new CreateLookupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   arn: "arn:aws:cloudwatch:us-east-1:123456789012:lookup/service_owners/3k7f2m9qx4pd8w1n6v0b5j2tz",
 *   createdAt: "2026-10-20T14:22:31Z"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateLookupCommand extends command<CreateLookupCommandInput, CreateLookupCommandOutput>(
  _ep0,
  _mw0,
  "CreateLookup",
  CreateLookup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateLookupRequest;
      output: CreateLookupResponse;
    };
    sdk: {
      input: CreateLookupCommandInput;
      output: CreateLookupCommandOutput;
    };
  };
}
