// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutAccountDataRetentionStorageRequest, PutAccountDataRetentionStorageResponse } from "../models/models_0";
import { PutAccountDataRetentionStorage$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutAccountDataRetentionStorageCommand}.
 */
export interface PutAccountDataRetentionStorageCommandInput extends PutAccountDataRetentionStorageRequest {}
/**
 * @public
 *
 * The output of {@link PutAccountDataRetentionStorageCommand}.
 */
export interface PutAccountDataRetentionStorageCommandOutput extends PutAccountDataRetentionStorageResponse, __MetadataBearer {}

/**
 * Creates or replaces the calling account's retention storage record for a model provider. Amazon Bedrock identifies the account from
 * your authenticated request. Requires resolved trusted access eligibility for a storage-capable program of the provider at a covering
 * scope; otherwise returns ConflictException. Writes replace the whole record; the last write wins.
 *
 * For `customer_managed` destinations, Amazon Bedrock validates the caller's and service's access to the bucket and key before saving the
 * configuration. The bucket and key must be in the AWS Region where you register the configuration. Validation failures reject the write.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BedrockClient, PutAccountDataRetentionStorageCommand } from "@aws-sdk/client-bedrock"; // ES Modules import
 * // const { BedrockClient, PutAccountDataRetentionStorageCommand } = require("@aws-sdk/client-bedrock"); // CommonJS import
 * // import type { BedrockClientConfig } from "@aws-sdk/client-bedrock";
 * const config = {}; // type is BedrockClientConfig
 * const client = new BedrockClient(config);
 * const input = { // PutAccountDataRetentionStorageRequest
 *   modelProvider: "anthropic" || "openai", // required
 *   storageDestination: "customer_managed" || "amazon_managed", // required
 *   storageConfiguration: { // DataRetentionStorageConfiguration
 *     kmsKeyArn: "STRING_VALUE", // required
 *     s3BucketArn: "STRING_VALUE", // required
 *     s3BucketOwner: "STRING_VALUE", // required
 *   },
 * };
 * const command = new PutAccountDataRetentionStorageCommand(input);
 * const response = await client.send(command);
 * // { // PutAccountDataRetentionStorageResponse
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
 * // };
 *
 * ```
 *
 * @param PutAccountDataRetentionStorageCommandInput - {@link PutAccountDataRetentionStorageCommandInput}
 * @returns {@link PutAccountDataRetentionStorageCommandOutput}
 * @see {@link PutAccountDataRetentionStorageCommandInput} for command's `input` shape.
 * @see {@link PutAccountDataRetentionStorageCommandOutput} for command's `response` shape.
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
export class PutAccountDataRetentionStorageCommand extends command<PutAccountDataRetentionStorageCommandInput, PutAccountDataRetentionStorageCommandOutput>(
  _ep0,
  _mw0,
  "PutAccountDataRetentionStorage",
  PutAccountDataRetentionStorage$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutAccountDataRetentionStorageRequest;
      output: PutAccountDataRetentionStorageResponse;
    };
    sdk: {
      input: PutAccountDataRetentionStorageCommandInput;
      output: PutAccountDataRetentionStorageCommandOutput;
    };
  };
}
