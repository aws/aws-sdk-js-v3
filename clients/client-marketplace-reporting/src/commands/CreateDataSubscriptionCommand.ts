// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateDataSubscriptionInput, CreateDataSubscriptionOutput } from "../models/models_0";
import { CreateDataSubscription$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateDataSubscriptionCommand}.
 */
export interface CreateDataSubscriptionCommandInput extends CreateDataSubscriptionInput {}
/**
 * @public
 *
 * The output of {@link CreateDataSubscriptionCommand}.
 */
export interface CreateDataSubscriptionCommandOutput extends CreateDataSubscriptionOutput, __MetadataBearer {}

/**
 * Creates a data subscription that delivers a seller dataset to an S3 bucket in the caller's AWS account on a schedule. The delivery destination is validated before the subscription is created: the service performs a test write to the bucket as its delivery principal using the supplied KMS key. Subscriptions are immutable; delete and recreate to change one.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MarketplaceReportingClient, CreateDataSubscriptionCommand } from "@aws-sdk/client-marketplace-reporting"; // ES Modules import
 * // const { MarketplaceReportingClient, CreateDataSubscriptionCommand } = require("@aws-sdk/client-marketplace-reporting"); // CommonJS import
 * // import type { MarketplaceReportingClientConfig } from "@aws-sdk/client-marketplace-reporting";
 * const config = {}; // type is MarketplaceReportingClientConfig
 * const client = new MarketplaceReportingClient(config);
 * const input = { // CreateDataSubscriptionInput
 *   datasetIdentifier: "STRING_VALUE", // required
 *   deliveryMethod: "S3", // required
 *   s3Arn: "STRING_VALUE", // required
 *   kmsKeyArn: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateDataSubscriptionCommand(input);
 * const response = await client.send(command);
 * // { // CreateDataSubscriptionOutput
 * //   dataSubscriptionIdentifier: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateDataSubscriptionCommandInput - {@link CreateDataSubscriptionCommandInput}
 * @returns {@link CreateDataSubscriptionCommandOutput}
 * @see {@link CreateDataSubscriptionCommandInput} for command's `input` shape.
 * @see {@link CreateDataSubscriptionCommandOutput} for command's `response` shape.
 * @see {@link MarketplaceReportingClientResolvedConfig | config} for MarketplaceReportingClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link BadRequestException} (client fault)
 *  <p>The request is malformed, or it contains an error such as an invalid parameter. Ensure the request has all required parameters.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  An active data subscription with the same dataset, delivery method, and destination already exists for the caller.
 *
 * @throws {@link IdempotentParameterMismatchException} (client fault)
 *  The supplied clientToken was used on a prior successful request with different parameters.
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The operation failed due to a server error.</p>
 *
 * @throws {@link KmsKeyAccessException} (client fault)
 *  The KMS key is not usable by the delivery principal for the destination bucket. Check the key policy.
 *
 * @throws {@link S3AccessException} (client fault)
 *  The destination S3 bucket is not accessible to the delivery principal. Check the bucket policy and ownership.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  Creating the data subscription would exceed the per-dataset subscription quota for the caller.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled. Retry with exponential backoff.
 *
 * @throws {@link UnauthorizedException} (client fault)
 *  <p>You do not have permission to perform this action.</p>
 *
 * @throws {@link MarketplaceReportingServiceException}
 * <p>Base exception class for all service exceptions from MarketplaceReporting service.</p>
 *
 *
 * @example Creating a data subscription
 * ```javascript
 * // The following example creates a subscription that delivers the billed revenue dataset to an S3 bucket in the calling account, encrypted with a KMS key the account owns.
 * const input = {
 *   datasetIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/Dataset/BilledRevenue_V1",
 *   deliveryMethod: "S3",
 *   kmsKeyArn: "arn:aws:kms:us-east-1:123456789012:key/1234abcd-12ab-34cd-56ef-1234567890ab",
 *   s3Arn: "arn:aws:s3:::example-seller-reporting-bucket"
 * };
 * const command = new CreateDataSubscriptionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   dataSubscriptionIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/DataSubscription/ds-0123456789abcde"
 * }
 * *\/
 * ```
 *
 * @example Creating a data subscription with tags and an idempotency token
 * ```javascript
 * // The following example creates a subscription to the collections and disbursements dataset, applies tags at creation, and supplies a client token so the request can be retried safely for 24 hours.
 * const input = {
 *   clientToken: "7d3c1f0e-5b2a-4c9d-8e6f-0a1b2c3d4e5f",
 *   datasetIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/Dataset/CollectionsAndDisbursements_V1",
 *   deliveryMethod: "S3",
 *   kmsKeyArn: "arn:aws:kms:us-east-1:123456789012:key/1234abcd-12ab-34cd-56ef-1234567890ab",
 *   s3Arn: "arn:aws:s3:::example-seller-reporting-bucket",
 *   tags: {
 *     environment: "production",
 *     team: "finance"
 *   }
 * };
 * const command = new CreateDataSubscriptionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   dataSubscriptionIdentifier: "arn:aws:aws-marketplace::123456789012:AWSMarketplace/ReportingData/BillingEvent_V1/DataSubscription/ds-1a2b3c4d5e6f7g8"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateDataSubscriptionCommand extends command<CreateDataSubscriptionCommandInput, CreateDataSubscriptionCommandOutput>(
  _ep0,
  _mw0,
  "CreateDataSubscription",
  CreateDataSubscription$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateDataSubscriptionInput;
      output: CreateDataSubscriptionOutput;
    };
    sdk: {
      input: CreateDataSubscriptionCommandInput;
      output: CreateDataSubscriptionCommandOutput;
    };
  };
}
