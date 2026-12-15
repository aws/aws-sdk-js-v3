// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetTableMaintenanceJobStatusRequest, GetTableMaintenanceJobStatusResponse } from "../models/models_0";
import { GetTableMaintenanceJobStatus$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetTableMaintenanceJobStatusCommand}.
 */
export interface GetTableMaintenanceJobStatusCommandInput extends GetTableMaintenanceJobStatusRequest {}
/**
 * @public
 *
 * The output of {@link GetTableMaintenanceJobStatusCommand}.
 */
export interface GetTableMaintenanceJobStatusCommandOutput extends GetTableMaintenanceJobStatusResponse, __MetadataBearer {}

/**
 * <p>Gets the status of a maintenance job for a table. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-maintenance.html">S3 Tables maintenance</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> <dl> <dt>Permissions</dt> <dd> <p>You must have the <code>s3tables:GetTableMaintenanceJobStatus</code> permission to use this operation. </p> </dd> </dl>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3TablesClient, GetTableMaintenanceJobStatusCommand } from "@aws-sdk/client-s3tables"; // ES Modules import
 * // const { S3TablesClient, GetTableMaintenanceJobStatusCommand } = require("@aws-sdk/client-s3tables"); // CommonJS import
 * // import type { S3TablesClientConfig } from "@aws-sdk/client-s3tables";
 * const config = {}; // type is S3TablesClientConfig
 * const client = new S3TablesClient(config);
 * const input = { // GetTableMaintenanceJobStatusRequest
 *   tableBucketARN: "STRING_VALUE", // required
 *   namespace: "STRING_VALUE", // required
 *   name: "STRING_VALUE", // required
 * };
 * const command = new GetTableMaintenanceJobStatusCommand(input);
 * const response = await client.send(command);
 * // { // GetTableMaintenanceJobStatusResponse
 * //   tableARN: "STRING_VALUE", // required
 * //   status: { // TableMaintenanceJobStatus // required
 * //     "<keys>": { // TableMaintenanceJobStatusValue
 * //       status: "Not_Yet_Run" || "Successful" || "Failed" || "Disabled", // required
 * //       lastRunTimestamp: new Date("TIMESTAMP"),
 * //       failureMessage: "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetTableMaintenanceJobStatusCommandInput - {@link GetTableMaintenanceJobStatusCommandInput}
 * @returns {@link GetTableMaintenanceJobStatusCommandOutput}
 * @see {@link GetTableMaintenanceJobStatusCommandInput} for command's `input` shape.
 * @see {@link GetTableMaintenanceJobStatusCommandOutput} for command's `response` shape.
 * @see {@link S3TablesClientResolvedConfig | config} for S3TablesClient's `config` shape.
 *
 * @throws {@link BadRequestException} (client fault)
 *  <p>The request is invalid or malformed.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the resource's current state, such as a previous write, an existing table, or a migration that's in progress or already in the requested state. If the conflict is with a concurrent write, you can retry the request.</p>
 *
 * @throws {@link ForbiddenException} (client fault)
 *  <p>The caller isn't authorized to make the request.</p>
 *
 * @throws {@link InternalServerErrorException} (server fault)
 *  <p>The request failed due to an internal server error.</p>
 *
 * @throws {@link NotFoundException} (client fault)
 *  <p>The request was rejected because the specified resource could not be found.</p>
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *  <p>The limit on the number of requests per second was exceeded.</p>
 *
 * @throws {@link S3TablesServiceException}
 * <p>Base exception class for all service exceptions from S3Tables service.</p>
 *
 *
 * @public
 */
export class GetTableMaintenanceJobStatusCommand extends command<GetTableMaintenanceJobStatusCommandInput, GetTableMaintenanceJobStatusCommandOutput>(
  _ep0,
  _mw0,
  "GetTableMaintenanceJobStatus",
  GetTableMaintenanceJobStatus$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetTableMaintenanceJobStatusRequest;
      output: GetTableMaintenanceJobStatusResponse;
    };
    sdk: {
      input: GetTableMaintenanceJobStatusCommandInput;
      output: GetTableMaintenanceJobStatusCommandOutput;
    };
  };
}
