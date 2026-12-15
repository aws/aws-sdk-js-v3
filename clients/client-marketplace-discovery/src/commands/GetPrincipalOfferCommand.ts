// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetPrincipalOfferInput, GetPrincipalOfferOutput } from "../models/models_0";
import { GetPrincipalOffer$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPrincipalOfferCommand}.
 */
export interface GetPrincipalOfferCommandInput extends GetPrincipalOfferInput {}
/**
 * @public
 *
 * The output of {@link GetPrincipalOfferCommand}.
 */
export interface GetPrincipalOfferCommandOutput extends GetPrincipalOfferOutput, __MetadataBearer {}

/**
 * <p>Provides details about a principal offer, such as the seller of record, availability dates, and badges.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MarketplaceDiscoveryClient, GetPrincipalOfferCommand } from "@aws-sdk/client-marketplace-discovery"; // ES Modules import
 * // const { MarketplaceDiscoveryClient, GetPrincipalOfferCommand } = require("@aws-sdk/client-marketplace-discovery"); // CommonJS import
 * // import type { MarketplaceDiscoveryClientConfig } from "@aws-sdk/client-marketplace-discovery";
 * const config = {}; // type is MarketplaceDiscoveryClientConfig
 * const client = new MarketplaceDiscoveryClient(config);
 * const input = { // GetPrincipalOfferInput
 *   locale: "STRING_VALUE",
 *   principalOfferId: "STRING_VALUE", // required
 * };
 * const command = new GetPrincipalOfferCommand(input);
 * const response = await client.send(command);
 * // { // GetPrincipalOfferOutput
 * //   locale: "STRING_VALUE",
 * //   principalOfferId: "STRING_VALUE", // required
 * //   catalog: "STRING_VALUE", // required
 * //   principalOfferName: "STRING_VALUE",
 * //   availableFromTime: new Date("TIMESTAMP"),
 * //   expirationTime: new Date("TIMESTAMP"),
 * //   sellerOfRecord: { // SellerInformation
 * //     sellerProfileId: "STRING_VALUE", // required
 * //     displayName: "STRING_VALUE", // required
 * //   },
 * //   agreementProposalId: "STRING_VALUE", // required
 * //   badges: [ // PurchaseOptionBadgeList // required
 * //     { // PurchaseOptionBadge
 * //       displayName: "STRING_VALUE", // required
 * //       badgeType: "PRIVATE_PRICING" || "FUTURE_DATED" || "REPLACEMENT_OFFER" || "AUTO_RENEW" || "AMENDMENT", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetPrincipalOfferCommandInput - {@link GetPrincipalOfferCommandInput}
 * @returns {@link GetPrincipalOfferCommandOutput}
 * @see {@link GetPrincipalOfferCommandInput} for command's `input` shape.
 * @see {@link GetPrincipalOfferCommandOutput} for command's `response` shape.
 * @see {@link MarketplaceDiscoveryClientResolvedConfig | config} for MarketplaceDiscoveryClient's `config` shape.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource doesn't exist. Verify that the identifier is correct.</p>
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
 * @example Invoke GetPrincipalOffer for a principal offer
 * ```javascript
 * //
 * const input = {
 *   locale: "en-US",
 *   principalOfferId: "po-samplePrincipalOfferId"
 * };
 * const command = new GetPrincipalOfferCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   agreementProposalId: "at-sampleToken",
 *   availableFromTime: "2026-09-01T00:00:00.000Z",
 *   badges: [
 *     {
 *       badgeType: "PRIVATE_PRICING",
 *       displayName: "Private Pricing"
 *     }
 *   ],
 *   catalog: "AWSMarketplace",
 *   expirationTime: "2027-08-31T23:59:59.000Z",
 *   locale: "en-US",
 *   principalOfferId: "po-samplePrincipalOfferId",
 *   principalOfferName: "sample principal offer",
 *   sellerOfRecord: {
 *     displayName: "sample seller",
 *     sellerProfileId: "seller-sampleSellerId"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetPrincipalOfferCommand extends command<GetPrincipalOfferCommandInput, GetPrincipalOfferCommandOutput>(
  _ep0,
  _mw0,
  "GetPrincipalOffer",
  GetPrincipalOffer$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetPrincipalOfferInput;
      output: GetPrincipalOfferOutput;
    };
    sdk: {
      input: GetPrincipalOfferCommandInput;
      output: GetPrincipalOfferCommandOutput;
    };
  };
}
