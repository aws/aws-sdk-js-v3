// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListTableMigrationsRequest, ListTableMigrationsResponse } from "../models/models_0";
import { ListTableMigrations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListTableMigrationsCommand}.
 */
export interface ListTableMigrationsCommandInput extends ListTableMigrationsRequest {}
/**
 * @public
 *
 * The output of {@link ListTableMigrationsCommand}.
 */
export interface ListTableMigrationsCommandOutput extends ListTableMigrationsResponse, __MetadataBearer {}

/**
 * Lists the migrations whose destination is in a table bucket, a namespace or a table. Specify a `tableBucketARN` to list the migrations
 * into a table bucket, and add a `namespace`, or a `namespace` and a `name`, to narrow the list. Or specify a `tableARN` to list the
 * migrations into a table.
 *
 * Migrations are listed newest first. Results are paginated: use `maxResults` to set the page size, and pass the `nextToken` from a
 * response to retrieve the next page of results. A page can contain fewer migrations than `maxResults`, or none, and still return a
 * `nextToken`. Continue until a response has no `nextToken`.
 *
 * - **Permissions**
 *
 *   - You must have the `s3tables:ListTableMigrations` permission to use this operation.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3TablesClient, ListTableMigrationsCommand } from "@aws-sdk/client-s3tables"; // ES Modules import
 * // const { S3TablesClient, ListTableMigrationsCommand } = require("@aws-sdk/client-s3tables"); // CommonJS import
 * // import type { S3TablesClientConfig } from "@aws-sdk/client-s3tables";
 * const config = {}; // type is S3TablesClientConfig
 * const client = new S3TablesClient(config);
 * const input = { // ListTableMigrationsRequest
 *   tableBucketARN: "STRING_VALUE",
 *   namespace: "STRING_VALUE",
 *   name: "STRING_VALUE",
 *   tableARN: "STRING_VALUE",
 *   state: "new" || "planning" || "pendingReview" || "queued" || "migrating" || "succeeded" || "failed" || "cancelling" || "cancelled",
 *   hasValidPlan: true || false,
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListTableMigrationsCommand(input);
 * const response = await client.send(command);
 * // { // ListTableMigrationsResponse
 * //   migrations: [ // MigrationSummaryList // required
 * //     { // MigrationSummary
 * //       migrationId: "STRING_VALUE", // required
 * //       tableBucketARN: "STRING_VALUE", // required
 * //       namespace: "STRING_VALUE", // required
 * //       tableARN: "STRING_VALUE",
 * //       name: "STRING_VALUE", // required
 * //       type: "start" || "sync", // required
 * //       state: "new" || "planning" || "pendingReview" || "queued" || "migrating" || "succeeded" || "failed" || "cancelling" || "cancelled", // required
 * //       hasValidPlan: true || false,
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       stateUpdatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListTableMigrationsCommandInput - {@link ListTableMigrationsCommandInput}
 * @returns {@link ListTableMigrationsCommandOutput}
 * @see {@link ListTableMigrationsCommandInput} for command's `input` shape.
 * @see {@link ListTableMigrationsCommandOutput} for command's `response` shape.
 * @see {@link S3TablesClientResolvedConfig | config} for S3TablesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The action cannot be performed because you do not have the required permission.
 *
 * @throws {@link BadRequestException} (client fault)
 *
 * The request is invalid or malformed.
 *
 * @throws {@link ForbiddenException} (client fault)
 *
 * The caller isn't authorized to make the request.
 *
 * @throws {@link InternalServerErrorException} (server fault)
 *
 * The request failed due to an internal server error.
 *
 * @throws {@link NotFoundException} (client fault)
 *
 * The request was rejected because the specified resource could not be found.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * The limit on the number of requests per second was exceeded.
 *
 * @throws {@link S3TablesServiceException}
 *
 * Base exception class for all service exceptions from S3Tables service.
 *
 * @public
 */
export class ListTableMigrationsCommand extends command<ListTableMigrationsCommandInput, ListTableMigrationsCommandOutput>(
  _ep0,
  _mw0,
  "ListTableMigrations",
  ListTableMigrations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListTableMigrationsRequest;
      output: ListTableMigrationsResponse;
    };
    sdk: {
      input: ListTableMigrationsCommandInput;
      output: ListTableMigrationsCommandOutput;
    };
  };
}
