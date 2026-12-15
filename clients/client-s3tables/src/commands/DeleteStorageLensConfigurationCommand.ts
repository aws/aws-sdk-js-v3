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
 * <p>Deletes an Amazon S3 Storage Lens for Tables configuration. Send the request to the configuration's home Region. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens.html">Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> <dl> <dt>Permissions</dt> <dd> <p>You must have the <code>s3tables:DeleteStorageLensConfiguration</code> permission to use this operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens-permissions.html">Setting Amazon S3 Storage Lens for Tables permissions</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> </dd> </dl>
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
 *  <p>The action cannot be performed because you do not have the required permission.</p>
 *
 * @throws {@link BadRequestException} (client fault)
 *  <p>The request is invalid or malformed.</p>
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
