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
 * Lists the Amazon S3 Storage Lens for Tables configurations in your account whose home Region is the Region that you send the request
 * to. For more information, see [Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for
 * Tables](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens.html) in the *Amazon Simple Storage Service User
 * Guide*.
 *
 * Results are paginated. To get the next page of results, pass the `nextToken` from a response in your next request. Continue until a
 * response has no `nextToken`.
 *
 * - **Permissions**
 *
 *   You must have the `s3tables:ListStorageLensConfigurations` permission to use this operation. For more information, see [Setting
 *   Amazon S3 Storage Lens for Tables
 *   permissions](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens-permissions.html) in the *Amazon Simple
 *   Storage Service User Guide*.
 *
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
