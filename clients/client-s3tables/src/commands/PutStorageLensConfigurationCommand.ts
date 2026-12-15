// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutStorageLensConfigurationRequest, PutStorageLensConfigurationResponse } from "../models/models_0";
import { PutStorageLensConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutStorageLensConfigurationCommand}.
 */
export interface PutStorageLensConfigurationCommandInput extends PutStorageLensConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link PutStorageLensConfigurationCommand}.
 */
export interface PutStorageLensConfigurationCommandOutput extends PutStorageLensConfigurationResponse, __MetadataBearer {}

/**
 * <p>Creates a new Amazon S3 Storage Lens for Tables configuration, or replaces an existing configuration that has the same ID. A configuration reports daily metrics about how the data in your table buckets is stored, accessed, and maintained. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens.html">Gaining visibility into your S3 Tables storage activity and usage with Amazon S3 Storage Lens for Tables</a> in the <i>Amazon Simple Storage Service User Guide</i>. For a complete list of S3 Storage Lens for Tables metrics, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens-metrics-glossary.html">Amazon S3 Storage Lens for Tables metrics glossary</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> <p>The Amazon Web Services Region that you send the request to becomes the configuration's home Region, and you can't change it later. You can create a configuration only in a supported home Region.</p> <dl> <dt>Permissions</dt> <dd> <p>To use this operation, you must have the following permissions:</p> <ul> <li> <p> <code>s3tables:PutStorageLensConfiguration</code> </p> </li> <li> <p> <code>s3tables:TagResource</code> – Required if you specify <code>tags</code>.</p> </li> <li> <p> <code>s3tables:UntagResource</code> – Required if the request removes tags from an existing configuration.</p> </li> <li> <p> <code>s3tables:CreateTableBucket</code> and <code>s3tables:PutTableBucketPolicy</code> – Required if you enable <code>storageLensTableDestination</code>. S3 Storage Lens uses them to create the Amazon Web Services managed table bucket <code>aws-s3</code> in your account.</p> </li> <li> <p> <code>organizations:DescribeOrganization</code> and <code>organizations:ListAWSServiceAccessForOrganization</code> – Required if you specify <code>awsOrg</code>.</p> </li> <li> <p> <code>organizations:ListDelegatedAdministrators</code> – Required if you specify <code>awsOrg</code> in a delegated administrator account.</p> </li> <li> <p> <code>iam:CreateServiceLinkedRole</code> – Required if you specify <code>awsOrg</code> and the service-linked role <code>AWSServiceRoleForS3StorageLens</code> doesn't exist in your account.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-storage-lens-permissions.html">Setting Amazon S3 Storage Lens for Tables permissions</a> in the <i>Amazon Simple Storage Service User Guide</i>.</p> </dd> </dl>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3TablesClient, PutStorageLensConfigurationCommand } from "@aws-sdk/client-s3tables"; // ES Modules import
 * // const { S3TablesClient, PutStorageLensConfigurationCommand } = require("@aws-sdk/client-s3tables"); // CommonJS import
 * // import type { S3TablesClientConfig } from "@aws-sdk/client-s3tables";
 * const config = {}; // type is S3TablesClientConfig
 * const client = new S3TablesClient(config);
 * const input = { // PutStorageLensConfigurationRequest
 *   storageLensId: "STRING_VALUE", // required
 *   storageLensConfiguration: { // StorageLensConfiguration
 *     id: "STRING_VALUE", // required
 *     advancedMetricsCategories: [ // StorageLensMetricsCategoryList // required
 *       "ActivityMetrics" || "MaintenanceMetrics" || "StorageMetrics",
 *     ],
 *     include: { // StorageLensScope
 *       tableBuckets: [ // TableBucketARNList
 *         "STRING_VALUE",
 *       ],
 *       regions: [ // RegionList
 *         "STRING_VALUE",
 *       ],
 *     },
 *     exclude: {
 *       tableBuckets: [
 *         "STRING_VALUE",
 *       ],
 *       regions: [
 *         "STRING_VALUE",
 *       ],
 *     },
 *     dataExport: { // StorageLensDataExport
 *       cloudWatchMetrics: { // StorageLensConfigurationItem
 *         isEnabled: true || false, // required
 *       },
 *       s3BucketDestination: { // S3BucketDestination
 *         format: "CSV" || "Parquet", // required
 *         outputSchemaVersion: "V_1", // required
 *         accountId: "STRING_VALUE", // required
 *         arn: "STRING_VALUE", // required
 *         prefix: "STRING_VALUE",
 *         encryption: { // EncryptionConfiguration
 *           sseAlgorithm: "AES256" || "aws:kms", // required
 *           kmsKeyArn: "STRING_VALUE",
 *         },
 *       },
 *       storageLensTableDestination: { // StorageLensTableDestination
 *         isEnabled: true || false, // required
 *         encryption: {
 *           sseAlgorithm: "AES256" || "aws:kms", // required
 *           kmsKeyArn: "STRING_VALUE",
 *         },
 *       },
 *     },
 *     isEnabled: true || false, // required
 *     awsOrg: { // StorageLensAwsOrg
 *       arn: "STRING_VALUE",
 *     },
 *     storageLensArn: "STRING_VALUE",
 *   },
 *   tags: { // Tags
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new PutStorageLensConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // PutStorageLensConfigurationResponse
 * //   arn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param PutStorageLensConfigurationCommandInput - {@link PutStorageLensConfigurationCommandInput}
 * @returns {@link PutStorageLensConfigurationCommandOutput}
 * @see {@link PutStorageLensConfigurationCommandInput} for command's `input` shape.
 * @see {@link PutStorageLensConfigurationCommandOutput} for command's `response` shape.
 * @see {@link S3TablesClientResolvedConfig | config} for S3TablesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The action cannot be performed because you do not have the required permission.</p>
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
 * @throws {@link TooManyRequestsException} (client fault)
 *  <p>The limit on the number of requests per second was exceeded.</p>
 *
 * @throws {@link S3TablesServiceException}
 * <p>Base exception class for all service exceptions from S3Tables service.</p>
 *
 *
 * @public
 */
export class PutStorageLensConfigurationCommand extends command<PutStorageLensConfigurationCommandInput, PutStorageLensConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "PutStorageLensConfiguration",
  PutStorageLensConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutStorageLensConfigurationRequest;
      output: PutStorageLensConfigurationResponse;
    };
    sdk: {
      input: PutStorageLensConfigurationCommandInput;
      output: PutStorageLensConfigurationCommandOutput;
    };
  };
}
