// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteStorageLensConfigurationRequest } from "../models/models_0";
import { DeleteStorageLensConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteStorageLensConfigurationCommand}.
 */
export interface DeleteStorageLensConfigurationCommandInput extends DeleteStorageLensConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link DeleteStorageLensConfigurationCommand}.
 */
export interface DeleteStorageLensConfigurationCommandOutput extends __MetadataBearer {}

/**
 * Deletes an Amazon S3 Storage Lens for Tables configuration. Send the request to the configuration's home Region. For more information,
 * see [Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for
 * Tables](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens.html) in the *Amazon Simple Storage Service User
 * Guide*.
 *
 * - **Permissions**
 *
 *   You must have the `s3tables:DeleteStorageLensConfiguration` permission to use this operation. For more information, see [Setting
 *   Amazon S3 Storage Lens for Tables
 *   permissions](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens-permissions.html) in the *Amazon Simple
 *   Storage Service User Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3TablesClient, DeleteStorageLensConfigurationCommand } from "@aws-sdk/client-s3tables"; // ES Modules import
 * // const { S3TablesClient, DeleteStorageLensConfigurationCommand } = require("@aws-sdk/client-s3tables"); // CommonJS import
 * // import type { S3TablesClientConfig } from "@aws-sdk/client-s3tables";
 * const config = {}; // type is S3TablesClientConfig
 * const client = new S3TablesClient(config);
 * const input = { // DeleteStorageLensConfigurationRequest
 *   storageLensId: "STRING_VALUE", // required
 * };
 * const command = new DeleteStorageLensConfigurationCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteStorageLensConfigurationCommandInput - {@link DeleteStorageLensConfigurationCommandInput}
 * @returns {@link DeleteStorageLensConfigurationCommandOutput}
 * @see {@link DeleteStorageLensConfigurationCommandInput} for command's `input` shape.
 * @see {@link DeleteStorageLensConfigurationCommandOutput} for command's `response` shape.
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
export class DeleteStorageLensConfigurationCommand extends command<DeleteStorageLensConfigurationCommandInput, DeleteStorageLensConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "DeleteStorageLensConfiguration",
  DeleteStorageLensConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteStorageLensConfigurationRequest;
      output: {};
    };
    sdk: {
      input: DeleteStorageLensConfigurationCommandInput;
      output: DeleteStorageLensConfigurationCommandOutput;
    };
  };
}
