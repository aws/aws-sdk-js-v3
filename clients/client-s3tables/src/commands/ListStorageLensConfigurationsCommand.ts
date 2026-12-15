// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListStorageLensConfigurationsRequest, ListStorageLensConfigurationsResponse } from "../models/models_0";
import { ListStorageLensConfigurations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListStorageLensConfigurationsCommand}.
 */
export interface ListStorageLensConfigurationsCommandInput extends ListStorageLensConfigurationsRequest {}
/**
 * @public
 *
 * The output of {@link ListStorageLensConfigurationsCommand}.
 */
export interface ListStorageLensConfigurationsCommandOutput extends ListStorageLensConfigurationsResponse, __MetadataBearer {}

/**
 * <p>Lists the Amazon S3 Storage Lens for Tables configurations in your account whose home Region is the Region that you send the request to. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens.html">Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> <p>Results are paginated. To get the next page of results, pass the <code>nextToken</code> from a response in your next request. Continue until a response has no <code>nextToken</code>.</p> <dl> <dt>Permissions</dt> <dd> <p>You must have the <code>s3tables:ListStorageLensConfigurations</code> permission to use this operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens-permissions.html">Setting Amazon S3 Storage Lens for Tables permissions</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> </dd> </dl>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3TablesClient, ListStorageLensConfigurationsCommand } from "@aws-sdk/client-s3tables"; // ES Modules import
 * // const { S3TablesClient, ListStorageLensConfigurationsCommand } = require("@aws-sdk/client-s3tables"); // CommonJS import
 * // import type { S3TablesClientConfig } from "@aws-sdk/client-s3tables";
 * const config = {}; // type is S3TablesClientConfig
 * const client = new S3TablesClient(config);
 * const input = { // ListStorageLensConfigurationsRequest
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListStorageLensConfigurationsCommand(input);
 * const response = await client.send(command);
 * // { // ListStorageLensConfigurationsResponse
 * //   nextToken: "STRING_VALUE",
 * //   storageLensConfigurations: [ // StorageLensConfigurationSummaryList // required
 * //     { // StorageLensConfigurationSummary
 * //       homeRegion: "STRING_VALUE", // required
 * //       id: "STRING_VALUE", // required
 * //       storageLensArn: "STRING_VALUE", // required
 * //       isEnabled: true || false,
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListStorageLensConfigurationsCommandInput - {@link ListStorageLensConfigurationsCommandInput}
 * @returns {@link ListStorageLensConfigurationsCommandOutput}
 * @see {@link ListStorageLensConfigurationsCommandInput} for command's `input` shape.
 * @see {@link ListStorageLensConfigurationsCommandOutput} for command's `response` shape.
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
export class ListStorageLensConfigurationsCommand extends command<ListStorageLensConfigurationsCommandInput, ListStorageLensConfigurationsCommandOutput>(
  _ep0,
  _mw0,
  "ListStorageLensConfigurations",
  ListStorageLensConfigurations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListStorageLensConfigurationsRequest;
      output: ListStorageLensConfigurationsResponse;
    };
    sdk: {
      input: ListStorageLensConfigurationsCommandInput;
      output: ListStorageLensConfigurationsCommandOutput;
    };
  };
}
