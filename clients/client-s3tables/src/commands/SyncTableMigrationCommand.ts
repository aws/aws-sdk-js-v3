// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SyncTableMigrationRequest, SyncTableMigrationResponse } from "../models/models_0";
import { SyncTableMigration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SyncTableMigrationCommand}.
 */
export interface SyncTableMigrationCommandInput extends SyncTableMigrationRequest {}
/**
 * @public
 *
 * The output of {@link SyncTableMigrationCommand}.
 */
export interface SyncTableMigrationCommandOutput extends SyncTableMigrationResponse, __MetadataBearer {}

/**
 * Migrates the changes in the source table since the previous start or sync, such as added and deleted source objects, into the
 * destination table. The sync runs asynchronously: this operation returns the migration ID of the sync and its initial state, and you
 * track progress with `GetTableMigration`.
 *
 * A sync uses the source, destination, and data migration settings of the table's migration, and plans the work and writes its reports in
 * the same way as `StartTableMigration`. You can sync after a start or sync that succeeded, failed, or was cancelled, if an earlier start
 * or sync of the table has a valid plan (`hasValidPlan`). You can't sync a table while a start or sync is in progress for it, and you can
 * sync a table until you call `CompleteTableMigration` for it.
 *
 * If you overwrite a source object after an earlier migration migrated it, the sync fails. If no earlier start or sync of the table has a
 * valid plan, you can't sync the table. To migrate it again, delete the destination table and start a new migration.
 *
 * - **Permissions**
 *
 *   - You must have the `s3tables:SyncTableMigration` permission to use this operation.
 *   - You must have the `iam:PassRole` permission on the role that you specify in `roleARN`, with a condition that allows passing it to
 *     `migration.s3tables.amazonaws.com`. Set the `iam:AssociatedResourceArn` condition key to the table ARN.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3TablesClient, SyncTableMigrationCommand } from "@aws-sdk/client-s3tables"; // ES Modules import
 * // const { S3TablesClient, SyncTableMigrationCommand } = require("@aws-sdk/client-s3tables"); // CommonJS import
 * // import type { S3TablesClientConfig } from "@aws-sdk/client-s3tables";
 * const config = {}; // type is S3TablesClientConfig
 * const client = new S3TablesClient(config);
 * const input = { // SyncTableMigrationRequest
 *   roleARN: "STRING_VALUE", // required
 *   tableARN: "STRING_VALUE", // required
 *   reviewMigrationPlan: true || false,
 *   migrationOutput: { // MigrationOutputConfiguration
 *     bucket: "STRING_VALUE", // required
 *     prefixes: { // MigrationReportPrefixes
 *       tableCompatibilityReport: "STRING_VALUE",
 *       objectCompatibilityReport: "STRING_VALUE",
 *       objectMigrationReport: "STRING_VALUE",
 *     },
 *   },
 * };
 * const command = new SyncTableMigrationCommand(input);
 * const response = await client.send(command);
 * // { // SyncTableMigrationResponse
 * //   migrationId: "STRING_VALUE", // required
 * //   state: "new" || "planning" || "pendingReview" || "queued" || "migrating" || "succeeded" || "failed" || "cancelling" || "cancelled", // required
 * // };
 *
 * ```
 *
 * @param SyncTableMigrationCommandInput - {@link SyncTableMigrationCommandInput}
 * @returns {@link SyncTableMigrationCommandOutput}
 * @see {@link SyncTableMigrationCommandInput} for command's `input` shape.
 * @see {@link SyncTableMigrationCommandOutput} for command's `response` shape.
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
export class SyncTableMigrationCommand extends command<SyncTableMigrationCommandInput, SyncTableMigrationCommandOutput>(
  _ep0,
  _mw0,
  "SyncTableMigration",
  SyncTableMigration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SyncTableMigrationRequest;
      output: SyncTableMigrationResponse;
    };
    sdk: {
      input: SyncTableMigrationCommandInput;
      output: SyncTableMigrationCommandOutput;
    };
  };
}
