// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { BatchGetOfferInput, BatchGetOfferOutput } from "../models/models_0";
import { BatchGetOffer$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link BatchGetOfferCommand}.
 */
export interface BatchGetOfferCommandInput extends BatchGetOfferInput {}
/**
 * @public
 *
 * The output of {@link BatchGetOfferCommand}.
 */
export interface BatchGetOfferCommandOutput extends BatchGetOfferOutput, __MetadataBearer {}

/**
 * <p>Retrieves multiple offers in one call. The operation returns partial results: the offers that were found are in <code>offers</code>, and failures for individual offer IDs are in <code>errors</code>. An empty <code>errors</code> list means that every requested offer was returned.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MarketplaceDiscoveryClient, BatchGetOfferCommand } from "@aws-sdk/client-marketplace-discovery"; // ES Modules import
 * // const { MarketplaceDiscoveryClient, BatchGetOfferCommand } = require("@aws-sdk/client-marketplace-discovery"); // CommonJS import
 * // import type { MarketplaceDiscoveryClientConfig } from "@aws-sdk/client-marketplace-discovery";
 * const config = {}; // type is MarketplaceDiscoveryClientConfig
 * const client = new MarketplaceDiscoveryClient(config);
 * const input = { // BatchGetOfferInput
 *   requests: [ // BatchGetOfferRequestEntryList // required
 *     { // BatchGetOfferRequestEntry
 *       locale: "STRING_VALUE",
 *       offerId: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new BatchGetOfferCommand(input);
 * const response = await client.send(command);
 * // { // BatchGetOfferOutput
 * //   offers: [ // BatchGetOfferResultList // required
 * //     { // GetOfferResult
 * //       locale: "STRING_VALUE",
 * //       offerId: "STRING_VALUE", // required
 * //       catalog: "STRING_VALUE", // required
 * //       offerName: "STRING_VALUE",
 * //       expirationTime: new Date("TIMESTAMP"),
 * //       availableFromTime: new Date("TIMESTAMP"),
 * //       sellerOfRecord: { // SellerInformation
 * //         sellerProfileId: "STRING_VALUE", // required
 * //         displayName: "STRING_VALUE", // required
 * //       },
 * //       associatedEntities: [ // OfferAssociatedEntityList // required
 * //         { // OfferAssociatedEntity
 * //           product: { // ProductInformation
 * //             productId: "STRING_VALUE", // required
 * //             productName: "STRING_VALUE", // required
 * //             manufacturer: {
 * //               sellerProfileId: "STRING_VALUE", // required
 * //               displayName: "STRING_VALUE", // required
 * //             },
 * //           },
 * //           offerSet: { // OfferSetInformation
 * //             offerSetId: "STRING_VALUE", // required
 * //             sellerOfRecord: {
 * //               sellerProfileId: "STRING_VALUE", // required
 * //               displayName: "STRING_VALUE", // required
 * //             },
 * //           },
 * //         },
 * //       ],
 * //       agreementProposalId: "STRING_VALUE", // required
 * //       replacementAgreementId: "STRING_VALUE",
 * //       amendmentAgreementId: "STRING_VALUE",
 * //       pricingModel: { // PricingModel
 * //         pricingModelType: "USAGE" || "CONTRACT" || "BYOL" || "FREE", // required
 * //         displayName: "STRING_VALUE", // required
 * //       },
 * //       badges: [ // PurchaseOptionBadgeList // required
 * //         { // PurchaseOptionBadge
 * //           displayName: "STRING_VALUE", // required
 * //           badgeType: "PRIVATE_PRICING" || "FUTURE_DATED" || "REPLACEMENT_OFFER" || "AUTO_RENEW" || "AMENDMENT", // required
 * //         },
 * //       ],
 * //       sellerComplianceDocuments: { // SellerComplianceDocumentMap
 * //         "<keys>": [ // SellerComplianceDocumentList
 * //           { // SellerComplianceDocument
 * //             contentType: "EMAIL" || "PHONE_NUMBER" || "LINK" || "OTHER", // required
 * //             value: "STRING_VALUE", // required
 * //             displayName: "STRING_VALUE",
 * //             documentType: "IN_NO_PERMANENT_ESTABLISHMENT_DECLARATION" || "IN_TAX_RESIDENCY_CERTIFICATE" || "IN_FORM_41", // required
 * //           },
 * //         ],
 * //       },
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
 * @param BatchGetOfferCommandInput - {@link BatchGetOfferCommandInput}
 * @returns {@link BatchGetOfferCommandOutput}
 * @see {@link BatchGetOfferCommandInput} for command's `input` shape.
 * @see {@link BatchGetOfferCommandOutput} for command's `response` shape.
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
 * @example Retrieve multiple offers with partial success (one id not found)
 * ```javascript
 * //
 * const input = {
 *   requests: [
 *     {
 *       locale: "en-US",
 *       offerId: "offer-sampleContractId"
 *     },
 *     {
 *       locale: "en-US",
 *       offerId: "offer-doesNotExist"
 *     }
 *   ]
 * };
 * const command = new BatchGetOfferCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   errors: [
 *     {
 *       code: "RESOURCE_NOT_FOUND",
 *       identifier: "offer-doesNotExist",
 *       message: "No offer was found for the requested id."
 *     }
 *   ],
 *   offers: [
 *     {
 *       agreementProposalId: "at-sampleToken",
 *       associatedEntities: [
 *         {
 *           product: {
 *             manufacturer: {
 *               displayName: "sample contract seller",
 *               sellerProfileId: "seller-sampleContractId"
 *             },
 *             productId: "prod-sampleContractId",
 *             productName: "sample contract product"
 *           }
 *         }
 *       ],
 *       availableFromTime: "2027-01-01T00:00:00.000Z",
 *       badges:       [],
 *       catalog: "AWSMarketplace",
 *       expirationTime: "2030-10-08T21:40:43.644Z",
 *       locale: "en-US",
 *       offerId: "offer-sampleContractId",
 *       offerName: "sample contract offer",
 *       pricingModel: {
 *         displayName: "Contract",
 *         pricingModelType: "CONTRACT"
 *       },
 *       sellerOfRecord: {
 *         displayName: "sample contract seller",
 *         sellerProfileId: "seller-sampleContractId"
 *       }
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class BatchGetOfferCommand extends command<BatchGetOfferCommandInput, BatchGetOfferCommandOutput>(
  _ep0,
  _mw0,
  "BatchGetOffer",
  BatchGetOffer$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: BatchGetOfferInput;
      output: BatchGetOfferOutput;
    };
    sdk: {
      input: BatchGetOfferCommandInput;
      output: BatchGetOfferCommandOutput;
    };
  };
}
