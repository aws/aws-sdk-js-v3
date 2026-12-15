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
 * Creates a data subscription that delivers a partner analytics dataset to an S3 bucket in the caller's AWS account on a schedule. The delivery destination is validated before the subscription is created: the service performs a test write to the bucket as its delivery principal using the supplied KMS key. Subscriptions are immutable; delete and recreate to change one.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAnalyticsClient, CreateDataSubscriptionCommand } from "@aws-sdk/client-partnercentral-analytics"; // ES Modules import
 * // const { PartnerCentralAnalyticsClient, CreateDataSubscriptionCommand } = require("@aws-sdk/client-partnercentral-analytics"); // CommonJS import
 * // import type { PartnerCentralAnalyticsClientConfig } from "@aws-sdk/client-partnercentral-analytics";
 * const config = {}; // type is PartnerCentralAnalyticsClientConfig
 * const client = new PartnerCentralAnalyticsClient(config);
 * const input = { // CreateDataSubscriptionInput
 *   catalog: "STRING_VALUE", // required
 *   datasetName: "STRING_VALUE", // required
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
 * @see {@link PartnerCentralAnalyticsClientResolvedConfig | config} for PartnerCentralAnalyticsClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  This exception is thrown when the client is not authorized to perform an action
 *
 * @throws {@link BadRequestException} (client fault)
 *  This exception is thrown when the request is not formatted correctly.
 *
 * @throws {@link ConflictException} (client fault)
 *  An active data subscription with the same dataset, delivery method, and destination already exists for the caller.
 *
 * @throws {@link IdempotentParameterMismatchException} (client fault)
 *  The supplied clientToken was used on a prior successful request with different parameters.
 *
 * @throws {@link InternalServerException} (server fault)
 *  Thrown when an unexpected error occurs while processing the request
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
 * @throws {@link TooManyRequestsException} (client fault)
 *  The request was denied due to request throttling. Reduce your request rate and retry with exponential backoff.
 *
 * @throws {@link PartnerCentralAnalyticsServiceException}
 * <p>Base exception class for all service exceptions from PartnerCentralAnalytics service.</p>
 *
 *
 * @example Creating a data subscription
 * ```javascript
 * // The following example creates a subscription that delivers the ACE Opportunity Pipeline dataset to an S3 bucket in the calling account, encrypted with a KMS key the account owns.
 * const input = {
 *   catalog: "AWS",
 *   datasetName: "opportunity_pipeline",
 *   deliveryMethod: "S3",
 *   kmsKeyArn: "arn:aws:kms:us-east-1:123456789012:key/1234abcd-12ab-34cd-56ef-1234567890ab",
 *   s3Arn: "arn:aws:s3:::example-partner-analytics-bucket"
 * };
 * const command = new CreateDataSubscriptionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   dataSubscriptionIdentifier: "arn:aws:partnercentral::123456789012:catalog/AWS/ReportingData/Opportunity_V1/DataSubscription/ds-0123456789abcde"
 * }
 * *\/
 * ```
 *
 * @example Creating a data subscription with tags and an idempotency token
 * ```javascript
 * // The following example subscribes to the ACE Leads dataset, applies tags at creation, and supplies a client token so the request can be retried safely for 24 hours.
 * const input = {
 *   catalog: "AWS",
 *   clientToken: "7d3c1f0e-5b2a-4c9d-8e6f-0a1b2c3d4e5f",
 *   datasetName: "leads",
 *   deliveryMethod: "S3",
 *   kmsKeyArn: "arn:aws:kms:us-east-1:123456789012:key/1234abcd-12ab-34cd-56ef-1234567890ab",
 *   s3Arn: "arn:aws:s3:::example-partner-analytics-bucket",
 *   tags: {
 *     environment: "production",
 *     team: "analytics"
 *   }
 * };
 * const command = new CreateDataSubscriptionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   dataSubscriptionIdentifier: "arn:aws:partnercentral::123456789012:catalog/AWS/ReportingData/Engagement_V1/DataSubscription/ds-1a2b3c4d5e6f7g8"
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
