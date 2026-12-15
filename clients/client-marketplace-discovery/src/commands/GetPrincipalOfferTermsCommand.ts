// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetPrincipalOfferTermsInput, GetPrincipalOfferTermsOutput } from "../models/models_0";
import { GetPrincipalOfferTerms$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPrincipalOfferTermsCommand}.
 */
export interface GetPrincipalOfferTermsCommandInput extends GetPrincipalOfferTermsInput {}
/**
 * @public
 *
 * The output of {@link GetPrincipalOfferTermsCommand}.
 */
export interface GetPrincipalOfferTermsCommandOutput extends GetPrincipalOfferTermsOutput, __MetadataBearer {}

/**
 * <p>Retrieves the terms attached to a principal offer, such as discount pricing terms, validity terms, and legal terms. The operation returns results in pages. Use <code>nextToken</code> to retrieve the next page.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { MarketplaceDiscoveryClient, GetPrincipalOfferTermsCommand } from "@aws-sdk/client-marketplace-discovery"; // ES Modules import
 * // const { MarketplaceDiscoveryClient, GetPrincipalOfferTermsCommand } = require("@aws-sdk/client-marketplace-discovery"); // CommonJS import
 * // import type { MarketplaceDiscoveryClientConfig } from "@aws-sdk/client-marketplace-discovery";
 * const config = {}; // type is MarketplaceDiscoveryClientConfig
 * const client = new MarketplaceDiscoveryClient(config);
 * const input = { // GetPrincipalOfferTermsInput
 *   locale: "STRING_VALUE",
 *   principalOfferId: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new GetPrincipalOfferTermsCommand(input);
 * const response = await client.send(command);
 * // { // GetPrincipalOfferTermsOutput
 * //   locale: "STRING_VALUE",
 * //   terms: [ // PrincipalOfferTermsList // required
 * //     { // PrincipalOfferTerm Union: only one key present
 * //       discountPricingTerm: { // DiscountPricingTerm
 * //         id: "STRING_VALUE", // required
 * //         type: "ByolPricingTerm" || "ConfigurableUpfrontPricingTerm" || "FixedUpfrontPricingTerm" || "UsageBasedPricingTerm" || "FreeTrialPricingTerm" || "LegalTerm" || "PaymentScheduleTerm" || "RecurringPaymentTerm" || "RenewalTerm" || "SupportTerm" || "ValidityTerm" || "VariablePaymentTerm" || "NetPaymentTerm" || "DiscountPricingTerm" || "CommitmentTerm", // required
 * //         discounts: [ // DiscountRuleList // required
 * //           { // DiscountRule
 * //             appliesTo: { // DiscountAppliesTo
 * //               products: [ // ProductList // required
 * //                 { // DiscountProduct
 * //                   id: "STRING_VALUE", // required
 * //                   productName: "STRING_VALUE", // required
 * //                 },
 * //               ],
 * //             },
 * //             dimensionDiscounts: [ // DimensionDiscountList // required
 * //               { // DimensionDiscount
 * //                 dimensionKey: "STRING_VALUE", // required
 * //                 displayName: "STRING_VALUE", // required
 * //                 discountPercentage: "STRING_VALUE", // required
 * //               },
 * //             ],
 * //             priceProtection: "Enabled" || "Disabled", // required
 * //           },
 * //         ],
 * //       },
 * //       validityTerm: { // ValidityTerm
 * //         id: "STRING_VALUE", // required
 * //         type: "ByolPricingTerm" || "ConfigurableUpfrontPricingTerm" || "FixedUpfrontPricingTerm" || "UsageBasedPricingTerm" || "FreeTrialPricingTerm" || "LegalTerm" || "PaymentScheduleTerm" || "RecurringPaymentTerm" || "RenewalTerm" || "SupportTerm" || "ValidityTerm" || "VariablePaymentTerm" || "NetPaymentTerm" || "DiscountPricingTerm" || "CommitmentTerm", // required
 * //         agreementDuration: "STRING_VALUE",
 * //         agreementEndDate: new Date("TIMESTAMP"),
 * //         agreementStartDate: new Date("TIMESTAMP"),
 * //       },
 * //       legalTerm: { // LegalTerm
 * //         id: "STRING_VALUE", // required
 * //         type: "ByolPricingTerm" || "ConfigurableUpfrontPricingTerm" || "FixedUpfrontPricingTerm" || "UsageBasedPricingTerm" || "FreeTrialPricingTerm" || "LegalTerm" || "PaymentScheduleTerm" || "RecurringPaymentTerm" || "RenewalTerm" || "SupportTerm" || "ValidityTerm" || "VariablePaymentTerm" || "NetPaymentTerm" || "DiscountPricingTerm" || "CommitmentTerm", // required
 * //         documents: [ // DocumentList // required
 * //           { // DocumentItem
 * //             type: "CustomEula" || "CustomDsa" || "EnterpriseEula" || "StandardEula" || "StandardDsa", // required
 * //             url: "STRING_VALUE", // required
 * //             version: "STRING_VALUE",
 * //           },
 * //         ],
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetPrincipalOfferTermsCommandInput - {@link GetPrincipalOfferTermsCommandInput}
 * @returns {@link GetPrincipalOfferTermsCommandOutput}
 * @see {@link GetPrincipalOfferTermsCommandInput} for command's `input` shape.
 * @see {@link GetPrincipalOfferTermsCommandOutput} for command's `response` shape.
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
 * @example GetPrincipalOfferTerms for a principal offer with discount, validity, and legal terms
 * ```javascript
 * //
 * const input = {
 *   locale: "en-US",
 *   principalOfferId: "po-samplePrincipalOfferId"
 * };
 * const command = new GetPrincipalOfferTermsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   locale: "en-US",
 *   terms: [
 *     {
 *       discountPricingTerm: {
 *         discounts: [
 *           {
 *             appliesTo: {
 *               products: [
 *                 {
 *                   id: "prod-sampleId",
 *                   productName: "sample product name"
 *                 }
 *               ]
 *             },
 *             dimensionDiscounts: [
 *               {
 *                 dimensionKey: "sample-dimension-1",
 *                 discountPercentage: "20.00",
 *                 displayName: "sample dimension 1"
 *               },
 *               {
 *                 dimensionKey: "sample-dimension-2",
 *                 discountPercentage: "15.00",
 *                 displayName: "sample dimension 2"
 *               }
 *             ],
 *             priceProtection: "Enabled"
 *           }
 *         ],
 *         id: "term-sampleDiscountPricingId",
 *         type: "DiscountPricingTerm"
 *       }
 *     },
 *     {
 *       validityTerm: {
 *         agreementDuration: "P1Y",
 *         agreementEndDate: "2027-08-31T23:59:59.000Z",
 *         agreementStartDate: "2026-09-01T00:00:00.000Z",
 *         id: "term-sampleValidityId",
 *         type: "ValidityTerm"
 *       }
 *     },
 *     {
 *       legalTerm: {
 *         documents: [
 *           {
 *             type: "CustomEula",
 *             url: "https://example.com/eula"
 *           }
 *         ],
 *         id: "term-sampleLegalId",
 *         type: "LegalTerm"
 *       }
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetPrincipalOfferTermsCommand extends command<GetPrincipalOfferTermsCommandInput, GetPrincipalOfferTermsCommandOutput>(
  _ep0,
  _mw0,
  "GetPrincipalOfferTerms",
  GetPrincipalOfferTerms$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetPrincipalOfferTermsInput;
      output: GetPrincipalOfferTermsOutput;
    };
    sdk: {
      input: GetPrincipalOfferTermsCommandInput;
      output: GetPrincipalOfferTermsCommandOutput;
    };
  };
}
