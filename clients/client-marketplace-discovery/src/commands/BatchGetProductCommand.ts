// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetProductInput, BatchGetProductOutput } from "../models/models_0";
import { BatchGetProduct$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetProductCommand}.
 */
export interface BatchGetProductCommandInput extends BatchGetProductInput {}
/**
 * @public
 *
 * The output of {@link BatchGetProductCommand}.
 */
export interface BatchGetProductCommandOutput extends BatchGetProductOutput, __MetadataBearer {}

/**
 * <p>Retrieves multiple products in one call. The operation returns partial results: the products that were found are in <code>products</code>, and failures for individual product IDs are in <code>errors</code>. An empty <code>errors</code> list means that every requested product was returned.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MarketplaceDiscoveryClient, BatchGetProductCommand } from "@aws-sdk/client-marketplace-discovery"; // ES Modules import
 * // const { MarketplaceDiscoveryClient, BatchGetProductCommand } = require("@aws-sdk/client-marketplace-discovery"); // CommonJS import
 * // import type { MarketplaceDiscoveryClientConfig } from "@aws-sdk/client-marketplace-discovery";
 * const config = {}; // type is MarketplaceDiscoveryClientConfig
 * const client = new MarketplaceDiscoveryClient(config);
 * const input = { // BatchGetProductInput
 *   requests: [ // BatchGetProductRequestEntryList // required
 *     { // BatchGetProductRequestEntry
 *       locale: "STRING_VALUE",
 *       productId: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new BatchGetProductCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetProductOutput
 * //   products: [ // BatchGetProductResultList // required
 * //     { // GetProductResult
 * //       locale: "STRING_VALUE",
 * //       productId: "STRING_VALUE", // required
 * //       catalog: "STRING_VALUE", // required
 * //       productName: "STRING_VALUE", // required
 * //       manufacturer: { // SellerInformation
 * //         sellerProfileId: "STRING_VALUE", // required
 * //         displayName: "STRING_VALUE", // required
 * //       },
 * //       deployedOnAws: "DEPLOYED" || "NOT_DEPLOYED" || "NOT_APPLICABLE", // required
 * //       shortDescription: "STRING_VALUE", // required
 * //       longDescription: "STRING_VALUE", // required
 * //       logoThumbnailUrl: "STRING_VALUE", // required
 * //       fulfillmentOptionSummaries: [ // FulfillmentOptionSummaryList // required
 * //         { // FulfillmentOptionSummary
 * //           fulfillmentOptionType: "AMAZON_MACHINE_IMAGE" || "API" || "CLOUDFORMATION_TEMPLATE" || "CONTAINER" || "HELM" || "EKS_ADD_ON" || "EC2_IMAGE_BUILDER_COMPONENT" || "DATA_EXCHANGE" || "PROFESSIONAL_SERVICES" || "SAAS" || "SAGEMAKER_ALGORITHM" || "SAGEMAKER_MODEL" || "RTB_MODULE" || "ECR_PUBLIC" || "DATA_AS_A_SERVICE" || "AWS_VPC_SSE_CONNECT", // required
 * //           displayName: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       categories: [ // CategoryList // required
 * //         { // Category
 * //           categoryId: "STRING_VALUE", // required
 * //           displayName: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       highlights: [ // HighlightList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       promotionalMedia: [ // PromotionalMediaList // required
 * //         { // PromotionalMedia Union: only one key present
 * //           embeddedImage: { // PromotionalEmbeddedImage
 * //             title: "STRING_VALUE", // required
 * //             url: "STRING_VALUE", // required
 * //             description: "STRING_VALUE",
 * //           },
 * //           embeddedVideo: { // PromotionalEmbeddedVideo
 * //             title: "STRING_VALUE", // required
 * //             url: "STRING_VALUE", // required
 * //             preview: "STRING_VALUE", // required
 * //             thumbnail: "STRING_VALUE", // required
 * //             description: "STRING_VALUE",
 * //           },
 * //         },
 * //       ],
 * //       resources: [ // ResourceList // required
 * //         { // Resource
 * //           resourceType: "MANUFACTURER_SUPPORT" || "MANUFACTURER_INSTRUCTIONS", // required
 * //           contentType: "EMAIL" || "PHONE_NUMBER" || "LINK" || "OTHER", // required
 * //           value: "STRING_VALUE", // required
 * //           displayName: "STRING_VALUE",
 * //         },
 * //       ],
 * //       sellerEngagements: [ // SellerEngagementList // required
 * //         { // SellerEngagement
 * //           engagementType: "REQUEST_FOR_PRIVATE_OFFER" || "REQUEST_FOR_DEMO" || "EXPRESS_PRIVATE_OFFER" || "BUY_NOW" || "TRY_FOR_FREE", // required
 * //           contentType: "LINK", // required
 * //           value: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       listingId: "STRING_VALUE", // required
 * //       purchaseIndicators: [ // PurchaseIndicatorList // required
 * //         { // PurchaseIndicator
 * //           indicatorType: "NOT_AVAILABLE_FOR_SUBSCRIPTION" || "AVAILABLE_FOR_USE_WITHOUT_SUBSCRIPTION", // required
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   errors: [ // BatchGetErrorList // required
 * //     { // BatchGetError
 * //       identifier: "STRING_VALUE", // required
 * //       code: "RESOURCE_NOT_FOUND" || "INTERNAL_SERVICE_ERROR", // required
 * //       message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param BatchGetProductCommandInput - {@link BatchGetProductCommandInput}
 * @returns {@link BatchGetProductCommandOutput}
 * @see {@link BatchGetProductCommandInput} for command's `input` shape.
 * @see {@link BatchGetProductCommandOutput} for command's `response` shape.
 * @see {@link MarketplaceDiscoveryClientResolvedConfig | config} for MarketplaceDiscoveryClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have sufficient access to perform this operation. For the permissions that each operation requires, see <a href="https://docs.aws.amazon.com/marketplace/latest/developerguide/discovery-api-access-control.html">Access control for the AWS Marketplace Discovery API</a> in the <i>AWS Marketplace Developer Guide</i>.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>Unexpected error during processing of the request.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling. Reduce the frequency of your requests and retry.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints specified by the service. Check the <code>reason</code> field for the constraint that failed.</p>
 *
 * @throws {@link MarketplaceDiscoveryServiceException}
 * <p>Base exception class for all service exceptions from MarketplaceDiscovery service.</p>
 *
 *
 * @example Retrieve multiple products with partial success (one id not found)
 * ```javascript
 * //
 * const input = {
 *   requests: [
 *     {
 *       locale: "en-US",
 *       productId: "prod-sampleSaasId"
 *     },
 *     {
 *       locale: "en-US",
 *       productId: "prod-doesNotExist"
 *     }
 *   ]
 * };
 * const command = new BatchGetProductCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   errors: [
 *     {
 *       code: "RESOURCE_NOT_FOUND",
 *       identifier: "prod-doesNotExist",
 *       message: "No product was found for the requested id."
 *     }
 *   ],
 *   products: [
 *     {
 *       catalog: "AWSMarketplace",
 *       categories: [
 *         {
 *           categoryId: "sample-category-id",
 *           displayName: "Security"
 *         }
 *       ],
 *       deployedOnAws: "DEPLOYED",
 *       fulfillmentOptionSummaries: [
 *         {
 *           displayName: "SaaS",
 *           fulfillmentOptionType: "SAAS"
 *         }
 *       ],
 *       highlights: [
 *         "sample highlight"
 *       ],
 *       listingId: "listing-sampleSaasId",
 *       locale: "en-US",
 *       logoThumbnailUrl: "https://example.com/logos/sample-logo.png",
 *       longDescription: "sample long description",
 *       manufacturer: {
 *         displayName: "sample SaaS seller",
 *         sellerProfileId: "seller-sampleSaasId"
 *       },
 *       productId: "prod-sampleSaasId",
 *       productName: "sample SaaS product",
 *       promotionalMedia:       [],
 *       purchaseIndicators:       [],
 *       resources: [
 *         {
 *           contentType: "EMAIL",
 *           displayName: "Email Support",
 *           resourceType: "MANUFACTURER_SUPPORT",
 *           value: "support@example.com"
 *         }
 *       ],
 *       sellerEngagements: [
 *         {
 *           contentType: "LINK",
 *           engagementType: "REQUEST_FOR_DEMO",
 *           value: "https://aws.amazon.com/marketplace/customer-connect/demo/prodview-sampleSaasId"
 *         }
 *       ],
 *       shortDescription: "sample short description"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetProductCommand extends command<BatchGetProductCommandInput, BatchGetProductCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetProduct",
  BatchGetProduct$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetProductInput;
      output: BatchGetProductOutput;
    };
    sdk: {
      input: BatchGetProductCommandInput;
      output: BatchGetProductCommandOutput;
    };
  };
}
