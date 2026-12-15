// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateTableMigrationRequest, UpdateTableMigrationResponse } from "../models/models_0";
import { UpdateTableMigration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateTableMigrationCommand}.
 */
export interface UpdateTableMigrationCommandInput extends UpdateTableMigrationRequest {}
/**
 * @public
 *
 * The output of {@link UpdateTableMigrationCommand}.
 */
export interface UpdateTableMigrationCommandOutput extends UpdateTableMigrationResponse, __MetadataBearer {}

/**
 * Requests a state change for a migration. Identify the migration by its `migrationId` or by the `tableARN` of its destination table.
 *
 * Set `requestedState` to `queued` to continue a migration in the `pendingReview` state. The migration then moves to `queued` or
 * `migrating`. Set it to `cancelled` to cancel a migration that's `new`, `planning`, `pendingReview`, `queued`, or `migrating`. A
 * migration in the `new` state moves directly to `cancelled`. From the other states, the migration moves to `cancelling` and finishes the
 * work in progress. It then ends in the `cancelled` state, or in the `failed` state if any objects failed to migrate. Data that the
 * migration already committed stays in the destination table.
 *
 * If you request `queued` for a migration that's already `queued` or `migrating`, the request fails with a `ConflictException`. From any
 * other state except `pendingReview`, it fails with a `BadRequestException`.
 *
 * - **Permissions**
 *
 *   - You must have the `s3tables:UpdateTableMigration` permission to use this operation.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3TablesClient, UpdateTableMigrationCommand } from "@aws-sdk/client-s3tables"; // ES Modules import
 * // const { S3TablesClient, UpdateTableMigrationCommand } = require("@aws-sdk/client-s3tables"); // CommonJS import
 * // import type { S3TablesClientConfig } from "@aws-sdk/client-s3tables";
 * const config = {}; // type is S3TablesClientConfig
 * const client = new S3TablesClient(config);
 * const input = { // UpdateTableMigrationRequest
 *   tableARN: "STRING_VALUE",
 *   migrationId: "STRING_VALUE",
 *   requestedState: "queued" || "cancelled", // required
 *   updateDescription: "STRING_VALUE",
 * };
 * const command = new UpdateTableMigrationCommand(input);
 * const response = await client.send(command);
 * // { // UpdateTableMigrationResponse
 * //   migrationId: "STRING_VALUE", // required
 * //   state: "new" || "planning" || "pendingReview" || "queued" || "migrating" || "succeeded" || "failed" || "cancelling" || "cancelled", // required
 * //   tableARN: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param UpdateTableMigrationCommandInput - {@link UpdateTableMigrationCommandInput}
 * @returns {@link UpdateTableMigrationCommandOutput}
 * @see {@link UpdateTableMigrationCommandInput} for command's `input` shape.
 * @see {@link UpdateTableMigrationCommandOutput} for command's `response` shape.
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
export class UpdateTableMigrationCommand extends command<UpdateTableMigrationCommandInput, UpdateTableMigrationCommandOutput>(
  _ep0,
  _mw0,
  "UpdateTableMigration",
  UpdateTableMigration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateTableMigrationRequest;
      output: UpdateTableMigrationResponse;
    };
    sdk: {
      input: UpdateTableMigrationCommandInput;
      output: UpdateTableMigrationCommandOutput;
    };
  };
}
