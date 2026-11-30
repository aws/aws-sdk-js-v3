// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetStorageLensConfigurationRequest, GetStorageLensConfigurationResponse } from "../models/models_0";
import { GetStorageLensConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetStorageLensConfigurationCommand}.
 */
export interface GetStorageLensConfigurationCommandInput extends GetStorageLensConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link GetStorageLensConfigurationCommand}.
 */
export interface GetStorageLensConfigurationCommandOutput extends GetStorageLensConfigurationResponse, __MetadataBearer {}

/**
 * <p>Gets an Amazon S3 Storage Lens for Tables configuration. Send the request to the configuration's home Region. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens.html">Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables</a> in the <i>Amazon Simple Storage Service User Guide</i>. For a complete list of S3 Storage Lens for Tables metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens-metrics-glossary.html">Amazon S3 Storage Lens for Tables metrics glossary</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> <dl> <dt>Permissions</dt> <dd> <p>You must have the <code>s3tables:GetStorageLensConfiguration</code> permission to use this operation. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens-permissions.html">Setting Amazon S3 Storage Lens for Tables permissions</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> </dd> </dl>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3TablesClient, GetStorageLensConfigurationCommand } from "@aws-sdk/client-s3tables"; // ES Modules import
 * // const { S3TablesClient, GetStorageLensConfigurationCommand } = require("@aws-sdk/client-s3tables"); // CommonJS import
 * // import type { S3TablesClientConfig } from "@aws-sdk/client-s3tables";
 * const config = {}; // type is S3TablesClientConfig
 * const client = new S3TablesClient(config);
 * const input = { // GetStorageLensConfigurationRequest
 *   storageLensId: "STRING_VALUE", // required
 * };
 * const command = new GetStorageLensConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // GetStorageLensConfigurationResponse
 * //   storageLensConfiguration: { // StorageLensConfiguration
 * //     id: "STRING_VALUE", // required
 * //     advancedMetricsCategories: [ // StorageLensMetricsCategoryList // required
 * //       "ActivityMetrics" || "MaintenanceMetrics" || "StorageMetrics",
 * //     ],
 * //     include: { // StorageLensScope
 * //       tableBuckets: [ // TableBucketARNList
 * //         "STRING_VALUE",
 * //       ],
 * //       regions: [ // RegionList
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //     exclude: {
 * //       tableBuckets: [
 * //         "STRING_VALUE",
 * //       ],
 * //       regions: [
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //     dataExport: { // StorageLensDataExport
 * //       cloudWatchMetrics: { // StorageLensConfigurationItem
 * //         isEnabled: true || false, // required
 * //       },
 * //       s3BucketDestination: { // S3BucketDestination
 * //         format: "CSV" || "Parquet", // required
 * //         outputSchemaVersion: "V_1", // required
 * //         accountId: "STRING_VALUE", // required
 * //         arn: "STRING_VALUE", // required
 * //         prefix: "STRING_VALUE",
 * //         encryption: { // EncryptionConfiguration
 * //           sseAlgorithm: "AES256" || "aws:kms", // required
 * //           kmsKeyArn: "STRING_VALUE",
 * //         },
 * //       },
 * //       storageLensTableDestination: { // StorageLensTableDestination
 * //         isEnabled: true || false, // required
 * //         encryption: {
 * //           sseAlgorithm: "AES256" || "aws:kms", // required
 * //           kmsKeyArn: "STRING_VALUE",
 * //         },
 * //       },
 * //     },
 * //     isEnabled: true || false, // required
 * //     awsOrg: { // StorageLensAwsOrg
 * //       arn: "STRING_VALUE",
 * //     },
 * //     storageLensArn: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetStorageLensConfigurationCommandInput - {@link GetStorageLensConfigurationCommandInput}
 * @returns {@link GetStorageLensConfigurationCommandOutput}
 * @see {@link GetStorageLensConfigurationCommandInput} for command's `input` shape.
 * @see {@link GetStorageLensConfigurationCommandOutput} for command's `response` shape.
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
export class GetStorageLensConfigurationCommand extends command<GetStorageLensConfigurationCommandInput, GetStorageLensConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "GetStorageLensConfiguration",
  GetStorageLensConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetStorageLensConfigurationRequest;
      output: GetStorageLensConfigurationResponse;
    };
    sdk: {
      input: GetStorageLensConfigurationCommandInput;
      output: GetStorageLensConfigurationCommandOutput;
    };
  };
}
