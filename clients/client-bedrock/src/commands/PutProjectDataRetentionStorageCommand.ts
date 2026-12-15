// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutProjectDataRetentionStorageRequest, PutProjectDataRetentionStorageResponse } from "../models/models_0";
import { PutProjectDataRetentionStorage$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutProjectDataRetentionStorageCommand}.
 */
export interface PutProjectDataRetentionStorageCommandInput extends PutProjectDataRetentionStorageRequest {}
/**
 * @public
 *
 * The output of {@link PutProjectDataRetentionStorageCommand}.
 */
export interface PutProjectDataRetentionStorageCommandOutput extends PutProjectDataRetentionStorageResponse, __MetadataBearer {}

/**
 * Creates or replaces a project's retention storage record for a model provider. The project must be active in this AWS Region and owned
 * by the calling account. A missing or unowned project returns `ResourceNotFoundException`; an archived project returns
 * `ValidationException`.
 *
 * Requires applicable project, account, or organization approval for a storage-capable trusted access program of the provider, with no
 * applicable revocation. Otherwise, the operation returns `ConflictException`. Enrollment is not required to save the configuration.
 *
 * The request replaces the complete stored configuration. The last successful write wins.
 *
 * For `customer_managed` destinations, Amazon Bedrock validates the caller's and service's access to the bucket and key before saving the
 * configuration. The bucket and key must be in the AWS Region where you register the configuration. Validation failures reject the write.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockClient, PutProjectDataRetentionStorageCommand } from "@aws-sdk/client-bedrock"; // ES Modules import
 * // const { BedrockClient, PutProjectDataRetentionStorageCommand } = require("@aws-sdk/client-bedrock"); // CommonJS import
 * // import type { BedrockClientConfig } from "@aws-sdk/client-bedrock";
 * const config = {}; // type is BedrockClientConfig
 * const client = new BedrockClient(config);
 * const input = { // PutProjectDataRetentionStorageRequest
 *   projectIdentifier: "STRING_VALUE", // required
 *   modelProvider: "anthropic" || "openai", // required
 *   storageDestination: "customer_managed" || "amazon_managed", // required
 *   storageConfiguration: { // DataRetentionStorageConfiguration
 *     kmsKeyArn: "STRING_VALUE", // required
 *     s3BucketArn: "STRING_VALUE", // required
 *     s3BucketOwner: "STRING_VALUE", // required
 *   },
 * };
 * const command = new PutProjectDataRetentionStorageCommand(input);
 * const response = await client.send(command);
 * // { // PutProjectDataRetentionStorageResponse
 * //   scope: "account" || "organization" || "project", // required
 * //   modelProvider: "anthropic" || "openai", // required
 * //   storageDestination: "customer_managed" || "amazon_managed", // required
 * //   storageConfiguration: { // DataRetentionStorageConfiguration
 * //     kmsKeyArn: "STRING_VALUE", // required
 * //     s3BucketArn: "STRING_VALUE", // required
 * //     s3BucketOwner: "STRING_VALUE", // required
 * //   },
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * //   kmsKeyStatus: "pending" || "active" || "access_denied",
 * //   s3BucketStatus: "pending" || "active" || "access_denied",
 * //   projectArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param PutProjectDataRetentionStorageCommandInput - {@link PutProjectDataRetentionStorageCommandInput}
 * @returns {@link PutProjectDataRetentionStorageCommandOutput}
 * @see {@link PutProjectDataRetentionStorageCommandInput} for command's `input` shape.
 * @see {@link PutProjectDataRetentionStorageCommandOutput} for command's `response` shape.
 * @see {@link BedrockClientResolvedConfig | config} for BedrockClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The request is denied because of missing access permissions.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * Error occurred because of a conflict while performing an operation.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred. Retry your request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource Amazon Resource Name (ARN) was not found. Check the Amazon Resource Name (ARN) and try your request again.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The number of requests exceeds the limit. Resubmit your request later.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Input validation failed. Check your request parameters and retry the request.
 *
 * @throws {@link BedrockServiceException}
 *
 * Base exception class for all service exceptions from Bedrock service.
 *
 * @public
 */
export class PutProjectDataRetentionStorageCommand extends command<PutProjectDataRetentionStorageCommandInput, PutProjectDataRetentionStorageCommandOutput>(
  _ep0,
  _mw0,
  "PutProjectDataRetentionStorage",
  PutProjectDataRetentionStorage$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutProjectDataRetentionStorageRequest;
      output: PutProjectDataRetentionStorageResponse;
    };
    sdk: {
      input: PutProjectDataRetentionStorageCommandInput;
      output: PutProjectDataRetentionStorageCommandOutput;
    };
  };
}
