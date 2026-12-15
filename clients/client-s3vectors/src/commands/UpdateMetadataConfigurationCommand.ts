// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateMetadataConfigurationInput, UpdateMetadataConfigurationOutput } from "../models/models_0";
import { UpdateMetadataConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateMetadataConfigurationCommand}.
 */
export interface UpdateMetadataConfigurationCommandInput extends UpdateMetadataConfigurationInput {}
/**
 * @public
 *
 * The output of {@link UpdateMetadataConfigurationCommand}.
 */
export interface UpdateMetadataConfigurationCommandOutput extends UpdateMetadataConfigurationOutput, __MetadataBearer {}

/**
 * Adds or deletes text search configurations on a vector index. Specify either `add` or `delete`, but not both. The vector index must be
 * in `ENHANCED` mode.
 *
 * - **Permissions**
 *
 *   You must have the `s3vectors:UpdateMetadataConfiguration` permission to use this operation.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { S3VectorsClient, UpdateMetadataConfigurationCommand } from "@aws-sdk/client-s3vectors"; // ES Modules import
 * // const { S3VectorsClient, UpdateMetadataConfigurationCommand } = require("@aws-sdk/client-s3vectors"); // CommonJS import
 * // import type { S3VectorsClientConfig } from "@aws-sdk/client-s3vectors";
 * const config = {}; // type is S3VectorsClientConfig
 * const client = new S3VectorsClient(config);
 * const input = { // UpdateMetadataConfigurationInput
 *   vectorBucketName: "STRING_VALUE",
 *   indexName: "STRING_VALUE",
 *   indexArn: "STRING_VALUE",
 *   add: { // MetadataConfigurationAdd
 *     textSearchConfigurations: [ // TextSearchConfigurations
 *       { // TextSearchConfiguration
 *         metadataKey: "STRING_VALUE", // required
 *         language: "en" || "fr" || "es" || "pt" || "it" || "de" || "nl" || "zh" || "ja" || "ko",
 *         status: "ACTIVE" || "BUILDING",
 *       },
 *     ],
 *   },
 *   delete: { // MetadataConfigurationDelete
 *     textSearchConfigurations: [ // TextSearchConfigurationKeys
 *       { // TextSearchConfigurationKey
 *         metadataKey: "STRING_VALUE", // required
 *       },
 *     ],
 *   },
 * };
 * const command = new UpdateMetadataConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // UpdateMetadataConfigurationOutput
 * //   indexArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param UpdateMetadataConfigurationCommandInput - {@link UpdateMetadataConfigurationCommandInput}
 * @returns {@link UpdateMetadataConfigurationCommandOutput}
 * @see {@link UpdateMetadataConfigurationCommandInput} for command's `input` shape.
 * @see {@link UpdateMetadataConfigurationCommandOutput} for command's `response` shape.
 * @see {@link S3VectorsClientResolvedConfig | config} for S3VectorsClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request failed because a vector bucket name or a vector index name already exists. Vector bucket names must be unique within your
 * Amazon Web Services account for each Amazon Web Services Region. Vector index names must be unique within your vector bucket. Choose a
 * different vector bucket name or vector index name, and try again.
 *
 * @throws {@link NotFoundException} (client fault)
 *
 * The request was rejected because the specified resource can't be found.
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *
 * The service is unavailable. Wait briefly and retry your request. If it continues to fail, increase your waiting time between retries.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Access denied.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The request failed due to an internal server error.
 *
 * @throws {@link RequestTimeoutException} (client fault)
 *
 * The request timed out. Retry your request.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The requested action isn't valid.
 *
 * @throws {@link S3VectorsServiceException}
 *
 * Base exception class for all service exceptions from S3Vectors service.
 *
 * @public
 */
export class UpdateMetadataConfigurationCommand extends command<UpdateMetadataConfigurationCommandInput, UpdateMetadataConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "UpdateMetadataConfiguration",
  UpdateMetadataConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateMetadataConfigurationInput;
      output: UpdateMetadataConfigurationOutput;
    };
    sdk: {
      input: UpdateMetadataConfigurationCommandInput;
      output: UpdateMetadataConfigurationCommandOutput;
    };
  };
}
