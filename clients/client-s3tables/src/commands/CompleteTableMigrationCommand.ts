// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CompleteTableMigrationRequest } from "../models/models_0";
import { CompleteTableMigration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CompleteTableMigrationCommand}.
 */
export interface CompleteTableMigrationCommandInput extends CompleteTableMigrationRequest {}
/**
 * @public
 *
 * The output of {@link CompleteTableMigrationCommand}.
 */
export interface CompleteTableMigrationCommandOutput extends __MetadataBearer {}

/**
 * Completes the migration of a table. The table's most recent migration must be in the `succeeded`, `failed` or `cancelled` state. After
 * you complete the migration, you can't sync the table again, and you can write to and maintain the table as you do any other table:
 * compaction starts, and unreferenced file removal follows the table bucket's configuration. You can't undo this operation. Calling it
 * again for the same table returns a `ConflictException`.
 *
 * - **Permissions**
 *
 *   - You must have the `s3tables:CompleteTableMigration` permission to use this operation.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3TablesClient, CompleteTableMigrationCommand } from "@aws-sdk/client-s3tables"; // ES Modules import
 * // const { S3TablesClient, CompleteTableMigrationCommand } = require("@aws-sdk/client-s3tables"); // CommonJS import
 * // import type { S3TablesClientConfig } from "@aws-sdk/client-s3tables";
 * const config = {}; // type is S3TablesClientConfig
 * const client = new S3TablesClient(config);
 * const input = { // CompleteTableMigrationRequest
 *   tableARN: "STRING_VALUE", // required
 * };
 * const command = new CompleteTableMigrationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param CompleteTableMigrationCommandInput - {@link CompleteTableMigrationCommandInput}
 * @returns {@link CompleteTableMigrationCommandOutput}
 * @see {@link CompleteTableMigrationCommandInput} for command's `input` shape.
 * @see {@link CompleteTableMigrationCommandOutput} for command's `response` shape.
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
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the resource's current state, such as a previous write, an existing table, or a migration that's in progress
 * or already in the requested state. If the conflict is with a concurrent write, you can retry the request.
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
export class CompleteTableMigrationCommand extends command<CompleteTableMigrationCommandInput, CompleteTableMigrationCommandOutput>(
  _ep0,
  _mw0,
  "CompleteTableMigration",
  CompleteTableMigration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CompleteTableMigrationRequest;
      output: {};
    };
    sdk: {
      input: CompleteTableMigrationCommandInput;
      output: CompleteTableMigrationCommandOutput;
    };
  };
}
