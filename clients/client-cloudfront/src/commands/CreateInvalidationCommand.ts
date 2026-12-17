// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateInvalidationRequest, CreateInvalidationResult } from "../models/models_0";
import { CreateInvalidation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateInvalidationCommand}.
 */
export interface CreateInvalidationCommandInput extends CreateInvalidationRequest {}
/**
 * @public
 *
 * The output of {@link CreateInvalidationCommand}.
 */
export interface CreateInvalidationCommandOutput extends CreateInvalidationResult, __MetadataBearer {}

/**
 * Create a new invalidation. For more information, see [Invalidating
 * files](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html) in the *Amazon CloudFront Developer
 * Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudFrontClient, CreateInvalidationCommand } from "@aws-sdk/client-cloudfront"; // ES Modules import
 * // const { CloudFrontClient, CreateInvalidationCommand } = require("@aws-sdk/client-cloudfront"); // CommonJS import
 * // import type { CloudFrontClientConfig } from "@aws-sdk/client-cloudfront";
 * const config = {}; // type is CloudFrontClientConfig
 * const client = new CloudFrontClient(config);
 * const input = { // CreateInvalidationRequest
 *   DistributionId: "STRING_VALUE", // required
 *   InvalidationBatch: { // InvalidationBatch
 *     Paths: { // Paths
 *       Quantity: Number("int"), // required
 *       Items: [ // PathList
 *         "STRING_VALUE",
 *       ],
 *     },
 *     CallerReference: "STRING_VALUE", // required
 *   },
 * };
 * const command = new CreateInvalidationCommand(input);
 * const response = await client.send(command);
 * // { // CreateInvalidationResult
 * //   Location: "STRING_VALUE",
 * //   Invalidation: { // Invalidation
 * //     Id: "STRING_VALUE", // required
 * //     Status: "STRING_VALUE", // required
 * //     CreateTime: new Date("TIMESTAMP"), // required
 * //     InvalidationBatch: { // InvalidationBatch
 * //       Paths: { // Paths
 * //         Quantity: Number("int"), // required
 * //         Items: [ // PathList
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //       CallerReference: "STRING_VALUE", // required
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateInvalidationCommandInput - {@link CreateInvalidationCommandInput}
 * @returns {@link CreateInvalidationCommandOutput}
 * @see {@link CreateInvalidationCommandInput} for command's `input` shape.
 * @see {@link CreateInvalidationCommandOutput} for command's `response` shape.
 * @see {@link CloudFrontClientResolvedConfig | config} for CloudFrontClient's `config` shape.
 *
 * @throws {@link AccessDenied} (client fault)
 *
 * Access denied.
 *
 * @throws {@link BatchTooLarge} (client fault)
 *
 * Invalidation batch specified is too large.
 *
 * @throws {@link InconsistentQuantities} (client fault)
 *
 * The value of `Quantity` and the size of `Items` don't match.
 *
 * @throws {@link InvalidArgument} (client fault)
 *
 * An argument is invalid.
 *
 * @throws {@link MissingBody} (client fault)
 *
 * This operation requires a body. Ensure that the body is present and the `Content-Type` header is set.
 *
 * @throws {@link NoSuchDistribution} (client fault)
 *
 * The specified distribution does not exist.
 *
 * @throws {@link TooManyInvalidationsInProgress} (client fault)
 *
 * You have exceeded the maximum number of allowable InProgress invalidation batch requests, or invalidation objects.
 *
 * @throws {@link CloudFrontServiceException}
 *
 * Base exception class for all service exceptions from CloudFront service.
 *
 * @example To create a mixed path and tag invalidation
 * ```javascript
 * // The following command creates an invalidation that includes both path items and tag items in the same batch. Path items start with / and tag items start with #.
 * const input = {
 *   DistributionId: "E1A2SI6ABUP8J5",
 *   InvalidationBatch: {
 *     CallerReference: "my-mixed-invalidation-2025",
 *     Paths: {
 *       Items: [
 *         "/index.html",
 *         "#user1",
 *         "/images/*",
 *         "#product-category:electronics"
 *       ],
 *       Quantity: 4
 *     }
 *   }
 * };
 * const command = new CreateInvalidationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Invalidation: {
 *     CreateTime: "2025-06-15T12:05:00.000Z",
 *     Id: "I3K1J32QDVZPJL",
 *     InvalidationBatch: {
 *       CallerReference: "my-mixed-invalidation-2025",
 *       Paths: {
 *         Items: [
 *           "/index.html",
 *           "#user1",
 *           "/images/*",
 *           "#product-category:electronics"
 *         ],
 *         Quantity: 4
 *       }
 *     },
 *     Status: "InProgress"
 *   },
 *   Location: "https://cloudfront.amazonaws.com/2020-05-31/distribution/E1A2SI6ABUP8J5/invalidation/I3K1J32QDVZPJL"
 * }
 * *\/
 * ```
 *
 * @example To create a tag invalidation
 * ```javascript
 * // The following command creates an invalidation using cache tags. Tag items are prefixed with # to distinguish them from path items.
 * const input = {
 *   DistributionId: "E1A2SI6ABUP8J5",
 *   InvalidationBatch: {
 *     CallerReference: "my-tag-invalidation-2025",
 *     Paths: {
 *       Items: [
 *         "#user1",
 *         "#product-category:electronics",
 *         "#image-version:v2"
 *       ],
 *       Quantity: 3
 *     }
 *   }
 * };
 * const command = new CreateInvalidationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Invalidation: {
 *     CreateTime: "2025-06-15T12:00:00.000Z",
 *     Id: "I2J0I21PCUYOIK",
 *     InvalidationBatch: {
 *       CallerReference: "my-tag-invalidation-2025",
 *       Paths: {
 *         Items: [
 *           "#user1",
 *           "#product-category:electronics",
 *           "#image-version:v2"
 *         ],
 *         Quantity: 3
 *       }
 *     },
 *     Status: "InProgress"
 *   },
 *   Location: "https://cloudfront.amazonaws.com/2020-05-31/distribution/E1A2SI6ABUP8J5/invalidation/I2J0I21PCUYOIK"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateInvalidationCommand extends command<CreateInvalidationCommandInput, CreateInvalidationCommandOutput>(
  _ep0,
  _mw0,
  "CreateInvalidation",
  CreateInvalidation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateInvalidationRequest;
      output: CreateInvalidationResult;
    };
    sdk: {
      input: CreateInvalidationCommandInput;
      output: CreateInvalidationCommandOutput;
    };
  };
}
