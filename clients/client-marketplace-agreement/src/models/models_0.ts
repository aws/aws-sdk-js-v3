// smithy-typescript generated code
import type {
  AgreementApprovalPartyType,
  AgreementApprovalStatus,
  AgreementApprovalType,
  AgreementCancellationRequestReasonCode,
  AgreementCancellationRequestStatus,
  AgreementEntitlementStatus,
  AgreementEntitlementStatusReasonCode,
  AgreementRequestStatus,
  AgreementStatus,
  ApprovalRequirement,
  ApproverOutcomeStatus,
  BillingAdjustmentErrorCode,
  BillingAdjustmentReasonCode,
  BillingAdjustmentStatus,
  ContactType,
  EndTimeBehaviorReasonCode,
  EndTimeBehaviorType,
  Intent,
  InvoiceType,
  LineItemGroupBy,
  OfferVisibilityScope,
  PaymentRequestApprovalStrategy,
  PaymentRequestStatus,
  PriceProtection,
  SortOrder,
  TaxEstimation,
  Timing,
} from "./enums";

/**
 * <p>A purchase order reference for a charge on the agreement request.</p>
 * @public
 */
export interface AgreementApprovalPurchaseOrder {
  /**
   * <p>The unique identifier of the charge to associate the purchase order with. Use <code>GetAgreementRequest</code> to retrieve the charges of the agreement request.</p>
   * @public
   */
  chargeId: string | undefined;

  /**
   * <p>The purchase order reference to associate with the charge.</p>
   * @public
   */
  purchaseOrderReference?: string | undefined;
}

/**
 * <p>The approval decision for an agreement approval.</p>
 * @public
 */
export interface BuyerAgreementApprovalApproverInput {
  /**
   * <p>The unique identifier of the agreement approval to approve.</p>
   * @public
   */
  agreementApprovalId: string | undefined;

  /**
   * <p>An optional list of purchase order references to associate with charges on the agreement request.</p>
   * @public
   */
  purchaseOrders?: AgreementApprovalPurchaseOrder[] | undefined;

  /**
   * <p>An optional note that explains the decision (1-1000 characters).</p>
   * @public
   */
  note?: string | undefined;

  /**
   * <p>The <code>approverOutcomeId</code> of the approver to decide on behalf of. You must be the management account or a delegated administrator of your AWS organization to set this field. Use <code>GetAgreementApproval</code> to retrieve the <code>approverOutcomeId</code> of each approver.</p>
   * @public
   */
  approverOutcomeIdToOverride?: string | undefined;
}

/**
 * @public
 */
export interface AcceptAgreementApprovalInput {
  /**
   * <p>The approval decision for an agreement approval that the buyer's organization requires.</p>
   * @public
   */
  buyerAgreementApprovalApproverInput?: BuyerAgreementApprovalApproverInput | undefined;
}

/**
 * @public
 */
export interface AcceptAgreementApprovalOutput {}

/**
 * <p>The input fails to satisfy the constraints specified by the service.</p>
 * @public
 */
export interface ValidationExceptionField {
  /**
   * <p>The name of the field associated with the error.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>See applicable actions.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface AcceptAgreementCancellationRequestInput {
  /**
   * <p>The unique identifier of the agreement associated with the cancellation request.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>The unique identifier of the cancellation request to accept.</p>
   * @public
   */
  agreementCancellationRequestId: string | undefined;
}

/**
 * @public
 */
export interface AcceptAgreementCancellationRequestOutput {
  /**
   * <p>The unique identifier of the agreement associated with this cancellation request.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The unique identifier of the accepted cancellation request.</p>
   * @public
   */
  agreementCancellationRequestId?: string | undefined;

  /**
   * <p>The updated status of the cancellation request, which is <code>APPROVED</code>.</p>
   * @public
   */
  status?: AgreementCancellationRequestStatus | undefined;

  /**
   * <p>The original reason code provided when the cancellation request was created.</p>
   * @public
   */
  reasonCode?: AgreementCancellationRequestReasonCode | undefined;

  /**
   * <p>The detailed description of the cancellation reason, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The date and time when the cancellation request was originally created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time when the cancellation request was accepted.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface AcceptAgreementPaymentRequestInput {
  /**
   * <p>The unique identifier of the payment request to accept.</p>
   * @public
   */
  paymentRequestId: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with the payment request.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>An optional purchase order reference that buyers can provide to associate the payment request with their internal purchase order system.</p>
   * @public
   */
  purchaseOrderReference?: string | undefined;
}

/**
 * @public
 */
export interface AcceptAgreementPaymentRequestOutput {
  /**
   * <p>The unique identifier of the accepted payment request.</p>
   * @public
   */
  paymentRequestId?: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with this payment request.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The updated status of the payment request, which is <code>APPROVED</code>.</p>
   * @public
   */
  status?: PaymentRequestStatus | undefined;

  /**
   * <p>The descriptive name of the payment request.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The detailed description of the payment request, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The amount that was approved to be charged.</p>
   * @public
   */
  chargeAmount?: string | undefined;

  /**
   * <p>The currency code for the charge amount.</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>The date and time when the payment request was originally created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time when the payment request was accepted.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>Contains information about a purchase order association to a charge within an agreement.</p>
 * @public
 */
export interface PurchaseOrder {
  /**
   * <p>The unique identifier of the charge to associate the purchase order with.</p>
   * @public
   */
  chargeId: string | undefined;

  /**
   * <p>The revision of the charge.</p>
   * @public
   */
  chargeRevision?: number | undefined;

  /**
   * <p>The unique identifier of the agreement associated with this charge.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The purchase order reference to associate with the charge.</p>
   * @public
   */
  purchaseOrderReference?: string | undefined;
}

/**
 * @public
 */
export interface AcceptAgreementRequestInput {
  /**
   * <p>The unique identifier of the agreement request.</p>
   * @public
   */
  agreementRequestId: string | undefined;

  /**
   * <p>A list of purchase orders associated with accepting a marketplace agreement request.</p>
   * @public
   */
  purchaseOrders?: PurchaseOrder[] | undefined;
}

/**
 * @public
 */
export interface AcceptAgreementRequestOutput {
  /**
   * <p>The unique identifier of the agreement created or modified by accepting the agreement request.</p>
   * @public
   */
  agreementId?: string | undefined;
}

/**
 * <p>Enables you and your customers to move your existing agreements to AWS Marketplace. The customer won't be charged for product usage in AWS Marketplace because they already paid for the product outside of AWS Marketplace.</p>
 * @public
 */
export interface ByolPricingTerm {
  /**
   * <p>Type of the term being updated.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;
}

/**
 * <p>Defines the total pre-tax amount that the acceptor commits to spend over the duration of the agreement. Charges under the other accepted terms count toward the commitment. If those charges' total is less than the commitment by the end of the agreement, the acceptor is billed for the difference.</p>
 * @public
 */
export interface CommitmentTerm {
  /**
   * <p>Type of the term.</p>
   * @public
   */
  type: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The total amount committed for the duration of the agreement, before tax, in the currency given by <code>currencyCode</code>.</p>
   * @public
   */
  totalAmount?: string | undefined;

  /**
   * <p>The currency of the committed pre-tax amount.</p>
   * @public
   */
  currencyCode?: string | undefined;
}

/**
 * <p>Defines the dimensions that the acceptor has purchased from the overall set of dimensions presented in the rate card.</p>
 * @public
 */
export interface Dimension {
  /**
   * <p>The name of key value of the dimension.</p>
   * @public
   */
  dimensionKey: string | undefined;

  /**
   * <p>The number of units of the dimension the acceptor has purchased.</p> <note> <p>For Agreements with <code>ConfigurableUpfrontPricingTerm</code>, the <code>RateCard</code> section will define the prices and dimensions defined by the seller (proposer), whereas the <code>Configuration</code> section will define the actual dimensions, prices, and units the buyer has chosen to accept.</p> </note>
   * @public
   */
  dimensionValue: number | undefined;
}

/**
 * <p>Defines a prepaid payment model that allows buyers to configure the entitlements they want to purchase and the duration.</p>
 * @public
 */
export interface ConfigurableUpfrontPricingTermConfiguration {
  /**
   * <p>Defines the length of time for which the particular pricing/dimension is being purchased by the acceptor.</p>
   * @public
   */
  selectorValue: string | undefined;

  /**
   * <p>Defines the dimensions that the acceptor has purchased from the overall set of dimensions presented in the rate card.</p>
   * @public
   */
  dimensions: Dimension[] | undefined;
}

/**
 * <p>Defines limits on how the term can be configured by acceptors. </p>
 * @public
 */
export interface Constraints {
  /**
   * <p>Determines if buyers are allowed to select multiple dimensions in the rate card. The possible values are <code>Allowed</code> and <code>Disallowed</code>. The default value is <code>Allowed</code>.</p>
   * @public
   */
  multipleDimensionSelection?: string | undefined;

  /**
   * <p>Determines if acceptors are allowed to configure quantity for each dimension in rate card. The possible values are <code>Allowed</code> and <code>Disallowed</code>. The default value is <code>Allowed</code>.</p>
   * @public
   */
  quantityConfiguration?: string | undefined;
}

/**
 * <p>A per-Region price override for a product dimension in a rate card.</p>
 * @public
 */
export interface RegionalPrice {
  /**
   * <p>The AWS Region that the price override applies to.</p>
   * @public
   */
  region: string | undefined;

  /**
   * <p>The per unit price for the product dimension in the specified AWS Region.</p>
   * @public
   */
  price: string | undefined;
}

/**
 * <p>Defines the per unit rates for each individual product dimension.</p>
 * @public
 */
export interface RateCardItem {
  /**
   * <p>Dimension for which the given entitlement applies. Dimensions represent categories of capacity in a product and are specified when the product is listed in AWS Marketplace.</p>
   * @public
   */
  dimensionKey?: string | undefined;

  /**
   * <p>Per unit price for the product dimension that's used for calculating the amount to be charged.</p>
   * @public
   */
  price?: string | undefined;

  /**
   * <p>The per-Region price overrides for the product dimension. When a Regional price is present for an AWS Region, it replaces the default <code>price</code>. This field is absent when the offer doesn't define regional price overrides.</p>
   * @public
   */
  regionalPrices?: RegionalPrice[] | undefined;
}

/**
 * <p>Differentiates between the mutually exclusive rate cards in the same pricing term to be selected by the buyer.</p>
 * @public
 */
export interface Selector {
  /**
   * <p>Category of selector.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>Contract duration. This field supports the ISO 8601 format. </p>
   * @public
   */
  value?: string | undefined;
}

/**
 * <p>Within the prepaid payment model defined under <code>ConfigurableUpfrontPricingTerm</code>, the <code>RateCardItem</code> defines all the various rate cards (including pricing and dimensions) that have been proposed.</p>
 * @public
 */
export interface ConfigurableUpfrontRateCardItem {
  /**
   * <p>Differentiates between the mutually exclusive rate cards in the same pricing term to be selected by the buyer.</p>
   * @public
   */
  selector?: Selector | undefined;

  /**
   * <p>Defines limits on how the term can be configured by acceptors.</p>
   * @public
   */
  constraints?: Constraints | undefined;

  /**
   * <p>Defines the per unit rates for product dimensions.</p>
   * @public
   */
  rateCard?: RateCardItem[] | undefined;
}

/**
 * <p>Defines a prepaid payment model that allows buyers to configure the entitlements they want to purchase and the duration.</p>
 * @public
 */
export interface ConfigurableUpfrontPricingTerm {
  /**
   * <p>Category of the term.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier of the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Defines the currency for the prices mentioned in the term.</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>A rate card defines the per unit rates for product dimensions.</p>
   * @public
   */
  rateCards?: ConfigurableUpfrontRateCardItem[] | undefined;

  /**
   * <p>Additional parameters specified by the acceptor while accepting the term.</p>
   * @public
   */
  configuration?: ConfigurableUpfrontPricingTermConfiguration | undefined;
}

/**
 * <p>A product that a discount rule applies to.</p>
 * @public
 */
export interface DiscountProduct {
  /**
   * <p>The unique identifier of the product.</p>
   * @public
   */
  id?: string | undefined;
}

/**
 * <p>The scope of a discount rule.</p>
 * @public
 */
export interface DiscountAppliesTo {
  /**
   * <p>The products that the discount rule applies to.</p>
   * @public
   */
  products?: DiscountProduct[] | undefined;
}

/**
 * <p>The discount for one dimension.</p>
 * @public
 */
export interface DimensionDiscount {
  /**
   * <p>The key of the dimension that the discount applies to.</p>
   * @public
   */
  dimensionKey?: string | undefined;

  /**
   * <p>The discount percentage, from <code>0</code> to <code>100</code> with up to two decimal places (for example, <code>30.00</code>).</p>
   * @public
   */
  discountPercentage?: string | undefined;
}

/**
 * <p>A discount rule that applies per-dimension discounts to a set of products.</p>
 * @public
 */
export interface DiscountRule {
  /**
   * <p>The products that the discount rule applies to.</p>
   * @public
   */
  appliesTo: DiscountAppliesTo | undefined;

  /**
   * <p>The discount percentage for each dimension that the rule covers.</p>
   * @public
   */
  dimensionDiscounts: DimensionDiscount[] | undefined;

  /**
   * <p>Whether price protection applies to the rule. Price protection covers whole products rather than only the discounted dimensions. When <code>Enabled</code>, the base-offer price at acceptance becomes the maximum price for every dimension that the base offer prices at acceptance, including dimensions that no rule discounts. A later price increase doesn't apply to those dimensions, and a later price decrease does.</p>
   * @public
   */
  priceProtection: PriceProtection | undefined;
}

/**
 * <p>The discounts of a <code>PrincipalPurchaseAgreement</code>. Each discount rule applies percentage discounts to dimensions of one or more products. The discount applies to the price of the offer that the buyer buys each product through (the base offer). If no rule covers a dimension, its price isn't discounted.</p>
 * @public
 */
export interface DiscountPricingTerm {
  /**
   * <p>Type of the term.</p>
   * @public
   */
  type: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The discount rules of the term. If more than one rule covers the same product and dimension pair, the largest discount percentage among them applies.</p>
   * @public
   */
  discounts?: DiscountRule[] | undefined;
}

/**
 * <p>Entitlements granted to the acceptor of fixed upfront as part of agreement execution.</p>
 * @public
 */
export interface GrantItem {
  /**
   * <p>Unique dimension key defined in the product document. Dimensions represent categories of capacity in a product and are specified when the product is listed in AWS Marketplace. </p>
   * @public
   */
  dimensionKey?: string | undefined;

  /**
   * <p>Maximum amount of capacity that the buyer can be entitled to the given dimension of the product. If <code>MaxQuantity</code> is not provided, the buyer will be able to use an unlimited amount of the given dimension. </p>
   * @public
   */
  maxQuantity?: number | undefined;
}

/**
 * <p>Defines a prepaid pricing model where the customers are charged a fixed upfront amount.</p>
 * @public
 */
export interface FixedUpfrontPricingTerm {
  /**
   * <p>Category of the term being updated.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Defines the currency for the prices mentioned in this term. </p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>Contract duration for the terms.</p>
   * @public
   */
  duration?: string | undefined;

  /**
   * <p>Fixed amount to be charged to the customer when this term is accepted.</p>
   * @public
   */
  price?: string | undefined;

  /**
   * <p>Entitlements granted to the acceptor of fixed upfront as part of agreement execution.</p>
   * @public
   */
  grants?: GrantItem[] | undefined;
}

/**
 * <p>Defines a short-term free pricing model where the buyers aren't charged anything within a specified limit.</p>
 * @public
 */
export interface FreeTrialPricingTerm {
  /**
   * <p>Category of the term.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the terms.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Duration of the free trial period. The allowed duration depends on the product type. For SaaS products, the free trial lasts 7 to 90 days.</p>
   * @public
   */
  duration?: string | undefined;

  /**
   * <p>Entitlements granted to the acceptor of a free trial as part of an agreement execution.</p>
   * @public
   */
  grants?: GrantItem[] | undefined;
}

/**
 * <p>Includes the list of references to legal resources proposed by the proposer to the acceptor. Each <code>DocumentItem</code> refers to an individual reference.</p>
 * @public
 */
export interface DocumentItem {
  /**
   * <p>Category of the document. Document types include:</p> <ul> <li> <p> <code>CustomEula</code> – A custom EULA provided by you as seller. A URL for a EULA stored in an accessible Amazon S3 bucket is required for this document type.</p> </li> <li> <p> <code>CustomDsa</code> – A custom Data Subscription Agreement (DSA) provided by you as seller. A URL for a DSA stored in an accessible Amazon S3 bucket is required for this document type.</p> </li> <li> <p> <code>StandardEula</code> – The Standard Contract for AWS Marketplace (SCMP). For more information about SCMP, see the AWS Marketplace Seller Guide. You don't provide a URL for this type because it's managed by AWS Marketplace.</p> </li> <li> <p> <code>StandardDsa</code> – DSA for AWS Marketplace. For more information about the DSA, see the AWS Data Exchange User Guide. You don't provide a URL for this type because it's managed by AWS Marketplace.</p> </li> </ul>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>A URL to the legal document for buyers to read. Required when <code>Type</code> is <code>CustomEula</code>.</p>
   * @public
   */
  url?: string | undefined;

  /**
   * <p>Version of standard contracts provided by AWS Marketplace. Required when Type is <code>StandardEula</code> or <code>StandardDsa</code>. </p>
   * @public
   */
  version?: string | undefined;
}

/**
 * <p>Defines the list of text agreements proposed to the acceptors. An example is the end user license agreement (EULA).</p>
 * @public
 */
export interface LegalTerm {
  /**
   * <p>Category of the term being updated.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>List of references to legal resources proposed to the buyers. An example is the EULA.</p>
   * @public
   */
  documents?: DocumentItem[] | undefined;
}

/**
 * <p>Defines the net payment due period for the agreement, specifying when payment is due after an invoice is issued.</p>
 * @public
 */
export interface NetPaymentTerm {
  /**
   * <p>Type of the term being updated.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The duration after an invoice is issued within which the payment is due. The duration is represented in the ISO 8601 format (for example, <code>P30D</code> for 30 days or <code>P60D</code> for 60 days).</p>
   * @public
   */
  paymentDuePeriod?: string | undefined;
}

/**
 * <p>An individual installment of the payment that includes the date and amount of the charge.</p>
 * @public
 */
export interface ScheduleItem {
  /**
   * <p>The date that the customer would pay the price defined in this payment schedule term. Invoices are generated on the date provided.</p>
   * @public
   */
  chargeDate?: Date | undefined;

  /**
   * <p>The price that the customer would pay on the scheduled date (chargeDate).</p>
   * @public
   */
  chargeAmount?: string | undefined;
}

/**
 * <p>Defines an installment-based pricing model where customers are charged a fixed price on different dates during the agreement validity period. This is used most commonly for flexible payment schedule pricing.</p>
 * @public
 */
export interface PaymentScheduleTerm {
  /**
   * <p>Type of the term.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Defines the currency for the prices mentioned in the term. </p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>List of the payment schedule where each element defines one installment of payment. It contains the information necessary for calculating the price.</p>
   * @public
   */
  schedule?: ScheduleItem[] | undefined;
}

/**
 * <p>Defines a pricing model where customers are charged a fixed recurring price at the end of each billing period.</p>
 * @public
 */
export interface RecurringPaymentTerm {
  /**
   * <p>Type of the term being updated.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Defines the currency for the prices mentioned in this term. </p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>Defines the recurrence at which buyers are charged.</p>
   * @public
   */
  billingPeriod?: string | undefined;

  /**
   * <p>Amount charged to the buyer every billing period.</p>
   * @public
   */
  price?: string | undefined;
}

/**
 * <p>Additional parameters specified by the acceptor while accepting the term.</p>
 * @public
 */
export interface RenewalTermConfiguration {
  /**
   * <p>Defines whether the acceptor has chosen to auto-renew the agreement when it reaches its end date. Can be set to <code>True</code> or <code>False</code>. The acceptor can change this value within the limits set by <code>LockoutPeriod</code> and <code>MaxRenewals</code>.</p>
   * @public
   */
  enableAutoRenew: boolean | undefined;
}

/**
 * <p>A fixed price increase that is applied each time the agreement renews.</p>
 * @public
 */
export interface FixedPercentage {
  /**
   * <p>The percentage by which the price increases at each renewal, from <code>0.00</code> to <code>100.00</code> with up to two decimal places. A value of <code>0.00</code> means that the agreement renews at the same price.</p>
   * @public
   */
  value?: string | undefined;
}

/**
 * <p>A range of price increase percentages that the proposer can choose from before the adjustment deadline of the agreement.</p> <p> <code>MinValue</code> will be less than <code>MaxValue</code>, and <code>DefaultValue</code> will fall within the range. When the proposer authorizes a single percentage instead of a range, <code>PriceIncrease</code> is a <code>FixedPercentage</code> rather than a <code>PercentageRange</code>.</p>
 * @public
 */
export interface PercentageRange {
  /**
   * <p>The lowest percentage that the proposer can choose, from <code>0.00</code> to <code>100.00</code> with up to two decimal places.</p>
   * @public
   */
  minValue?: string | undefined;

  /**
   * <p>The highest percentage that the proposer can choose, from <code>0.00</code> to <code>100.00</code> with up to two decimal places.</p>
   * @public
   */
  maxValue?: string | undefined;

  /**
   * <p>The percentage that is applied if the proposer doesn't choose a value before the adjustment deadline. Valid values range from <code>0.00</code> to <code>100.00</code>, with up to two decimal places.</p>
   * @public
   */
  defaultValue?: string | undefined;
}

/**
 * <p>The price increase that is applied each time the agreement renews. Exactly one of the following fields is set.</p>
 * @public
 */
export type PriceIncrease =
  | PriceIncrease.FixedPercentageMember
  | PriceIncrease.PercentageRangeMember
  | PriceIncrease.$UnknownMember;

/**
 * @public
 */
export namespace PriceIncrease {
  /**
   * <p>A fixed price increase percentage that is applied at each renewal.</p>
   * @public
   */
  export interface FixedPercentageMember {
    fixedPercentage: FixedPercentage;
    percentageRange?: never;
    $unknown?: never;
  }

  /**
   * <p>A range of price increase percentages that the proposer can choose from before the adjustment deadline of the agreement.</p>
   * @public
   */
  export interface PercentageRangeMember {
    fixedPercentage?: never;
    percentageRange: PercentageRange;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    fixedPercentage?: never;
    percentageRange?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    fixedPercentage: (value: FixedPercentage) => T;
    percentageRange: (value: PercentageRange) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A single installment in a payment schedule template. Because the start date of the renewed agreement isn't known when the offer is created, the charge date of each installment is expressed as an offset from that start date rather than as an absolute date.</p>
 * @public
 */
export interface PaymentScheduleEntry {
  /**
   * <p>The time between the start date of the renewed agreement and the date this installment is charged. The duration is represented in the ISO 8601 format in either whole months or whole days (for example, <code>P1M</code> for 1 month or <code>P30D</code> for 30 days). All installments in a schedule use the same unit.</p>
   * @public
   */
  chargeDateOffset?: string | undefined;

  /**
   * <p>The percentage of the total contract value of the renewed agreement that is charged in this installment. Valid values range from <code>0.01</code> to <code>100.00</code>, with up to two decimal places.</p>
   * @public
   */
  chargePercentage?: string | undefined;

  /**
   * <p>The day of the month on which this installment is charged, from <code>1</code> to <code>31</code>. Use this field to anchor the charge to a specific calendar day within the month identified by <code>ChargeDateOffset</code>. This field is supported only when <code>ChargeDateOffset</code> is expressed in months.</p>
   * @public
   */
  dayOfMonth?: number | undefined;
}

/**
 * <p>Defines the payment schedule that is applied to the renewed agreement.</p>
 * @public
 */
export interface PaymentScheduleTermTemplate {
  /**
   * <p>The installments that make up the payment schedule of the renewed agreement. The <code>ChargePercentage</code> values of all installments add up to <code>100</code>.</p>
   * @public
   */
  schedule?: PaymentScheduleEntry[] | undefined;
}

/**
 * <p>Defines how a specific type of term changes each time the agreement renews. Exactly one of the following fields is set.</p>
 * @public
 */
export type TermTemplate =
  | TermTemplate.PaymentScheduleTermTemplateMember
  | TermTemplate.$UnknownMember;

/**
 * @public
 */
export namespace TermTemplate {
  /**
   * <p>Defines the payment schedule that is applied to the renewed agreement.</p>
   * @public
   */
  export interface PaymentScheduleTermTemplateMember {
    paymentScheduleTermTemplate: PaymentScheduleTermTemplate;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    paymentScheduleTermTemplate?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    paymentScheduleTermTemplate: (value: PaymentScheduleTermTemplate) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Defines that on graceful expiration of the agreement (when the agreement ends on its pre-defined end date), a new agreement will be created using the accepted terms on the existing agreement. In other words, the agreement will be renewed. Presence of <code>RenewalTerm</code> in the offer document means that auto-renewal is allowed. The acceptor will have the option to accept or decline auto-renewal at the offer acceptance/agreement creation. The acceptor can also change this flag from <code>True</code> to <code>False</code> or <code>False</code> to <code>True</code>, within the limits set by <code>LockoutPeriod</code> and <code>MaxRenewals</code>. Setting the flag to <code>True</code> doesn't by itself guarantee that the agreement renews, because the proposer can also opt out.</p>
 * @public
 */
export interface RenewalTerm {
  /**
   * <p>Category of the term being updated. </p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Additional parameters specified by the acceptor while accepting the term.</p>
   * @public
   */
  configuration?: RenewalTermConfiguration | undefined;

  /**
   * <p>The renewal decision deadline, measured back from the end date of the agreement. This is the last day either party can opt in to or opt out of the renewal. The duration is represented in the ISO 8601 format in whole days (for example, <code>P30D</code> for 30 days or <code>P60D</code> for 60 days).</p> <p>The field is <code>null</code> when no renewal decision deadline is set. In that case, either party can change the auto-renewal decision up to the end date of the agreement.</p>
   * @public
   */
  lockoutPeriod?: string | undefined;

  /**
   * <p>The maximum number of times the agreement can be renewed. The field is <code>null</code> when the number of renewals is unlimited.</p> <p>After the agreement reaches this limit, it expires on its end date instead of renewing.</p>
   * @public
   */
  maxRenewals?: number | undefined;

  /**
   * <p>The date by which the proposer must finalize the price increase for the next renewal, measured back from the end date of the agreement. The duration is represented in the ISO 8601 format in whole days (for example, <code>P30D</code> for 30 days or <code>P60D</code> for 60 days).</p> <p>This field applies only when <code>PriceIncrease</code> is a <code>PercentageRange</code>. The field is <code>null</code> when <code>PriceIncrease</code> is a <code>FixedPercentage</code>, because the price increase is already fixed and there is nothing for the proposer to finalize. If the proposer doesn't finalize a value by the adjustment deadline, the <code>DefaultValue</code> of the range applies.</p> <p> <code>AdjustmentDeadline</code> must be greater than <code>LockoutPeriod</code>.</p>
   * @public
   */
  adjustmentDeadline?: string | undefined;

  /**
   * <p>The price increase that is applied each time the agreement renews. The field is <code>null</code> when the price doesn't change at renewal.</p>
   * @public
   */
  priceIncrease?: PriceIncrease | undefined;

  /**
   * <p>Defines how specific terms change each time the agreement renews. The field is <code>null</code> when no terms change at renewal.</p>
   * @public
   */
  termTemplates?: TermTemplate[] | undefined;
}

/**
 * <p>Defines the customer support available for the acceptors when they purchase the software.</p>
 * @public
 */
export interface SupportTerm {
  /**
   * <p>Category of the term being updated.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Free-text field about the refund policy description that will be shown to customers as is on the website and console.</p>
   * @public
   */
  refundPolicy?: string | undefined;
}

/**
 * <p>Within the pay-as-you-go model defined under <code>UsageBasedPricingTerm</code>, the <code>UsageBasedRateCardItem</code> defines an individual rate for a product dimension.</p>
 * @public
 */
export interface UsageBasedRateCardItem {
  /**
   * <p>Defines the per unit rates for product dimensions.</p>
   * @public
   */
  rateCard?: RateCardItem[] | undefined;
}

/**
 * <p>Defines a usage-based pricing model (typically, pay-as-you-go pricing), where the customers are charged based on product usage.</p>
 * @public
 */
export interface UsageBasedPricingTerm {
  /**
   * <p>Category of the term.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Defines the currency for the prices mentioned in the term. </p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>List of rate cards.</p>
   * @public
   */
  rateCards?: UsageBasedRateCardItem[] | undefined;
}

/**
 * <p>Defines the conditions that will keep an agreement created from this offer valid. </p>
 * @public
 */
export interface ValidityTerm {
  /**
   * <p>Category of the term being updated. </p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Defines the duration that the agreement remains active. If <code>AgreementStartDate</code> isn't provided, the agreement duration is relative to the agreement signature time. The duration is represented in the ISO_8601 format.</p>
   * @public
   */
  agreementDuration?: string | undefined;

  /**
   * <p>Defines the date when agreement starts. The agreement starts at 00:00:00.000 UTC on the date provided. If <code>AgreementStartDate</code> isn't provided, the agreement start date is determined based on agreement signature time.</p>
   * @public
   */
  agreementStartDate?: Date | undefined;

  /**
   * <p>Defines the date when the agreement ends. The agreement ends at 23:59:59.999 UTC on the date provided. If <code>AgreementEndDate</code> isn't provided, the agreement end date is determined by the validity of individual terms.</p>
   * @public
   */
  agreementEndDate?: Date | undefined;
}

/**
 * <p>Additional parameters specified by the acceptor while accepting the variable payment term.</p>
 * @public
 */
export interface VariablePaymentTermConfiguration {
  /**
   * <p>Defines the strategy for approving payment requests. Values include <code>AUTO_APPROVE_ON_EXPIRATION</code> and <code>WAIT_FOR_APPROVAL</code> </p>
   * @public
   */
  paymentRequestApprovalStrategy: PaymentRequestApprovalStrategy | undefined;

  /**
   * <p>Defines the duration after which a payment request is automatically approved if no further action is taken. This only applies when the payment request approval strategy is set to <code>AUTO_APPROVE_ON_EXPIRATION</code>. The duration is represented in the ISO_8601 format (for example, P10D for 10 days).</p>
   * @public
   */
  expirationDuration?: string | undefined;
}

/**
 * <p>Defines a payment model where sellers can submit variable payment requests up to a maximum charge amount, with configurable approval strategies and expiration timelines.</p>
 * @public
 */
export interface VariablePaymentTerm {
  /**
   * <p>Type of the term.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The unique identifier for the term.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Defines the currency for the prices mentioned in the term.</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>The maximum total amount that can be charged to the customer through variable payment requests under this term.</p>
   * @public
   */
  maxTotalChargeAmount?: string | undefined;

  /**
   * <p>Additional parameters specified by the acceptor while accepting the term.</p>
   * @public
   */
  configuration?: VariablePaymentTermConfiguration | undefined;

  /**
   * <p>The payment request approval strategies that the proposer allows acceptors to select when accepting the term. Supported values are <code>AUTO_APPROVE_ON_EXPIRATION</code>, <code>WAIT_FOR_APPROVAL</code>, and <code>AUTO_APPROVE_ON_CREATION</code>.</p>
   * @public
   */
  paymentRequestApprovalStrategies?: PaymentRequestApprovalStrategy[] | undefined;
}

/**
 * <p>A subset of terms proposed by the proposer, which have been accepted by the acceptor as part of agreement creation.</p>
 * @public
 */
export type AcceptedTerm =
  | AcceptedTerm.ByolPricingTermMember
  | AcceptedTerm.CommitmentTermMember
  | AcceptedTerm.ConfigurableUpfrontPricingTermMember
  | AcceptedTerm.DiscountPricingTermMember
  | AcceptedTerm.FixedUpfrontPricingTermMember
  | AcceptedTerm.FreeTrialPricingTermMember
  | AcceptedTerm.LegalTermMember
  | AcceptedTerm.NetPaymentTermMember
  | AcceptedTerm.PaymentScheduleTermMember
  | AcceptedTerm.RecurringPaymentTermMember
  | AcceptedTerm.RenewalTermMember
  | AcceptedTerm.SupportTermMember
  | AcceptedTerm.UsageBasedPricingTermMember
  | AcceptedTerm.ValidityTermMember
  | AcceptedTerm.VariablePaymentTermMember
  | AcceptedTerm.$UnknownMember;

/**
 * @public
 */
export namespace AcceptedTerm {
  /**
   * <p>Defines the list of text agreements proposed to the acceptors. An example is the end user license agreement (EULA).</p>
   * @public
   */
  export interface LegalTermMember {
    legalTerm: LegalTerm;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines the customer support available for the acceptors when they purchase the software.</p>
   * @public
   */
  export interface SupportTermMember {
    legalTerm?: never;
    supportTerm: SupportTerm;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines that on graceful expiration of the agreement (when the agreement ends on its pre-defined end date), a new agreement will be created using the accepted terms on the existing agreement. In other words, the agreement will be renewed. Presence of <code>RenewalTerm</code> in the offer document means that auto-renewal is allowed. The acceptor will have the option to accept or decline auto-renewal at the offer acceptance/agreement creation. The acceptor can also change this flag from <code>True</code> to <code>False</code> or <code>False</code> to <code>True</code>, within the limits set by <code>LockoutPeriod</code> and <code>MaxRenewals</code>. Setting the flag to <code>True</code> doesn't by itself guarantee that the agreement renews, because the proposer can also opt out.</p>
   * @public
   */
  export interface RenewalTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm: RenewalTerm;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a usage-based pricing model (typically, pay-as-you-go pricing), where the customers are charged based on product usage.</p>
   * @public
   */
  export interface UsageBasedPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm: UsageBasedPricingTerm;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a prepaid payment model that allows buyers to configure the entitlements they want to purchase and the duration.</p>
   * @public
   */
  export interface ConfigurableUpfrontPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm: ConfigurableUpfrontPricingTerm;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Enables you and your customers to move your existing agreements to AWS Marketplace. The customer won't be charged for product usage in AWS Marketplace because they already paid for the product outside of AWS Marketplace.</p>
   * @public
   */
  export interface ByolPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm: ByolPricingTerm;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a pricing model where customers are charged a fixed recurring price at the end of each billing period.</p>
   * @public
   */
  export interface RecurringPaymentTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm: RecurringPaymentTerm;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines the conditions that will keep an agreement created from this offer valid.</p>
   * @public
   */
  export interface ValidityTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm: ValidityTerm;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines an installment-based pricing model where customers are charged a fixed price on different dates during the agreement validity period. This is used most commonly for flexible payment schedule pricing.</p>
   * @public
   */
  export interface PaymentScheduleTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm: PaymentScheduleTerm;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a short-term free pricing model where the buyers aren't charged anything within a specified limit.</p>
   * @public
   */
  export interface FreeTrialPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm: FreeTrialPricingTerm;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a pre-paid pricing model where the customers are charged a fixed upfront amount.</p>
   * @public
   */
  export interface FixedUpfrontPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm: FixedUpfrontPricingTerm;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a payment model where sellers can submit variable payment requests up to a maximum charge amount, with configurable approval strategies and expiration timelines.</p>
   * @public
   */
  export interface VariablePaymentTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm: VariablePaymentTerm;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines the net payment due period for the agreement, specifying when payment is due after an invoice is issued.</p>
   * @public
   */
  export interface NetPaymentTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm: NetPaymentTerm;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>The percentage discounts that a <code>PrincipalPurchaseAgreement</code> applies to the buyer's base-offer prices for the covered products and dimensions.</p>
   * @public
   */
  export interface DiscountPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm: DiscountPricingTerm;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines the total pre-tax amount that the acceptor commits to spend over the duration of the agreement. Charges under the other accepted terms count toward the commitment. If those charges' total is less than the commitment by the end of the agreement, the acceptor is billed for the difference.</p>
   * @public
   */
  export interface CommitmentTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm: CommitmentTerm;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    legalTerm: (value: LegalTerm) => T;
    supportTerm: (value: SupportTerm) => T;
    renewalTerm: (value: RenewalTerm) => T;
    usageBasedPricingTerm: (value: UsageBasedPricingTerm) => T;
    configurableUpfrontPricingTerm: (value: ConfigurableUpfrontPricingTerm) => T;
    byolPricingTerm: (value: ByolPricingTerm) => T;
    recurringPaymentTerm: (value: RecurringPaymentTerm) => T;
    validityTerm: (value: ValidityTerm) => T;
    paymentScheduleTerm: (value: PaymentScheduleTerm) => T;
    freeTrialPricingTerm: (value: FreeTrialPricingTerm) => T;
    fixedUpfrontPricingTerm: (value: FixedUpfrontPricingTerm) => T;
    variablePaymentTerm: (value: VariablePaymentTerm) => T;
    netPaymentTerm: (value: NetPaymentTerm) => T;
    discountPricingTerm: (value: DiscountPricingTerm) => T;
    commitmentTerm: (value: CommitmentTerm) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The details of the party accepting the agreement terms. This is commonly the buyer for <code>PurchaseAgreement</code>.</p>
 * @public
 */
export interface Acceptor {
  /**
   * <p>The AWS account ID of the acceptor.</p>
   * @public
   */
  accountId?: string | undefined;
}

/**
 * <p>The contact information of the acceptor.</p>
 * @public
 */
export interface AcceptorContact {
  /**
   * <p>The first name of the acceptor contact.</p>
   * @public
   */
  firstName: string | undefined;

  /**
   * <p>The last name of the acceptor contact.</p>
   * @public
   */
  lastName: string | undefined;

  /**
   * <p>The email address of the acceptor contact.</p>
   * @public
   */
  emailAddress: string | undefined;

  /**
   * <p>The name of the company that the acceptor contact represents.</p>
   * @public
   */
  companyName: string | undefined;

  /**
   * <p>The ISO-3166 two-letter country code for the acceptor contact.</p>
   * @public
   */
  countryCode: string | undefined;
}

/**
 * <p>The approval criteria for a group of approvers.</p>
 * @public
 */
export interface BuyerAgreementApprovalCriteria {
  /**
   * <p>The number of approvers in the group who must approve before the level is approved.</p>
   * @public
   */
  requiredApprovalCount: number | undefined;
}

/**
 * <p>An approver that represents the administrators of the buyer's AWS organization. The management account or a delegated administrator of the organization can decide for this approver.</p>
 * @public
 */
export interface AwsOrganizationAdminApprover {
  /**
   * <p>The ID of the AWS organization.</p>
   * @public
   */
  organizationId: string | undefined;
}

/**
 * <p>An approver who is identified by an email address.</p>
 * @public
 */
export interface EmailApprover {
  /**
   * <p>The email address of the approver.</p>
   * @public
   */
  emailAddress: string | undefined;

  /**
   * <p>The name of the approver.</p>
   * @public
   */
  name?: string | undefined;
}

/**
 * <p>A procurement system that approves through the buyer's procurement integration.</p>
 * @public
 */
export interface ProcurementToolApprover {
  /**
   * <p>The name of the procurement system.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * <p>An approver in an approval plan.</p>
 * @public
 */
export type Approver =
  | Approver.AwsOrganizationAdminApproverMember
  | Approver.EmailApproverMember
  | Approver.ProcurementToolApproverMember
  | Approver.$UnknownMember;

/**
 * @public
 */
export namespace Approver {
  /**
   * <p>An approver who is identified by an email address.</p>
   * @public
   */
  export interface EmailApproverMember {
    emailApprover: EmailApprover;
    procurementToolApprover?: never;
    awsOrganizationAdminApprover?: never;
    $unknown?: never;
  }

  /**
   * <p>A procurement system that approves through the buyer's procurement integration.</p>
   * @public
   */
  export interface ProcurementToolApproverMember {
    emailApprover?: never;
    procurementToolApprover: ProcurementToolApprover;
    awsOrganizationAdminApprover?: never;
    $unknown?: never;
  }

  /**
   * <p>The administrators of the buyer's AWS organization.</p>
   * @public
   */
  export interface AwsOrganizationAdminApproverMember {
    emailApprover?: never;
    procurementToolApprover?: never;
    awsOrganizationAdminApprover: AwsOrganizationAdminApprover;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    emailApprover?: never;
    procurementToolApprover?: never;
    awsOrganizationAdminApprover?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    emailApprover: (value: EmailApprover) => T;
    procurementToolApprover: (value: ProcurementToolApprover) => T;
    awsOrganizationAdminApprover: (value: AwsOrganizationAdminApprover) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A group of approvers and the number of approvals the group requires.</p>
 * @public
 */
export interface BuyerAgreementApprovalPlanGroup {
  /**
   * <p>The number of approvers in the group who must approve.</p>
   * @public
   */
  approvalCriteria: BuyerAgreementApprovalCriteria | undefined;

  /**
   * <p>The approvers in the group.</p>
   * @public
   */
  approvers: Approver[] | undefined;
}

/**
 * <p>A level of an approval plan.</p>
 * @public
 */
export interface BuyerAgreementApprovalPlanLevel {
  /**
   * <p>The name of the level.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The group of approvers at this level.</p>
   * @public
   */
  groups: BuyerAgreementApprovalPlanGroup[] | undefined;
}

/**
 * <p>An approval rule in an approval policy.</p>
 * @public
 */
export interface BuyerAgreementApprovalPolicyRule {
  /**
   * <p>The name of the approval rule, as defined in the approval policy.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * <p>The approval policy, and the approval rules in it that matched the agreement request, that require an approval plan. One approval plan can come from several matched rules. Rules that use the same approval chain share one approval plan.</p>
 * @public
 */
export interface BuyerAgreementApprovalPolicySource {
  /**
   * <p>The identifier of the approval policy, a <code>ProcurementPolicy</code> entity in the AWS Marketplace Catalog API.</p>
   * @public
   */
  approvalPolicyId: string | undefined;

  /**
   * <p>The revision of the approval policy that was evaluated for the agreement request.</p>
   * @public
   */
  approvalPolicyRevision?: number | undefined;

  /**
   * <p>The approval rules in the approval policy that matched the agreement request and require this approval plan.</p>
   * @public
   */
  matchedRules: BuyerAgreementApprovalPolicyRule[] | undefined;
}

/**
 * <p>An approval plan that the buyer's organization requires, with its approval levels and the approvers at each level.</p>
 * @public
 */
export interface BuyerAgreementApprovalPlan {
  /**
   * <p>The identifier of the approval plan. Pass it in <code>StartAgreementApprovals</code> to start an agreement approval for this plan.</p>
   * @public
   */
  planReference: string | undefined;

  /**
   * <p>The name of the approval plan.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The approval levels of the plan, in the order they are evaluated. Approvers at a level can act only after the previous level is approved.</p>
   * @public
   */
  levels: BuyerAgreementApprovalPlanLevel[] | undefined;

  /**
   * <p>The approval policy that requires this approval plan, and the approval rules in it that matched the agreement request.</p>
   * @public
   */
  policySource?: BuyerAgreementApprovalPolicySource | undefined;
}

/**
 * <p>An approval plan that applies to an agreement request.</p>
 * @public
 */
export type AgreementApprovalPlan =
  | AgreementApprovalPlan.BuyerAgreementApprovalPlanMember
  | AgreementApprovalPlan.$UnknownMember;

/**
 * @public
 */
export namespace AgreementApprovalPlan {
  /**
   * <p>An approval plan that the buyer's organization requires.</p>
   * @public
   */
  export interface BuyerAgreementApprovalPlanMember {
    buyerAgreementApprovalPlan: BuyerAgreementApprovalPlan;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    buyerAgreementApprovalPlan?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    buyerAgreementApprovalPlan: (value: BuyerAgreementApprovalPlan) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The approval plan to start an agreement approval for, and an optional note for the approvers.</p>
 * @public
 */
export interface BuyerAgreementApprovalPlanInput {
  /**
   * <p>The identifier of the approval plan. Use <code>GetAgreementRequestApprovalPlans</code> to retrieve the approval plans of the agreement request.</p>
   * @public
   */
  planReference: string | undefined;

  /**
   * <p>An optional note for the approvers, such as the business reason for the purchase (1-1000 characters).</p>
   * @public
   */
  requesterNote?: string | undefined;
}

/**
 * <p>The approval plan to start an agreement approval for.</p>
 * @public
 */
export type AgreementApprovalPlanInput =
  | AgreementApprovalPlanInput.BuyerAgreementApprovalPlanInputMember
  | AgreementApprovalPlanInput.$UnknownMember;

/**
 * @public
 */
export namespace AgreementApprovalPlanInput {
  /**
   * <p>An approval plan that the buyer's organization requires.</p>
   * @public
   */
  export interface BuyerAgreementApprovalPlanInputMember {
    buyerAgreementApprovalPlanInput: BuyerAgreementApprovalPlanInput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    buyerAgreementApprovalPlanInput?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    buyerAgreementApprovalPlanInput: (value: BuyerAgreementApprovalPlanInput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A resource involved in the agreement, such as a product.</p>
 * @public
 */
export interface AgreementApprovalResource {
  /**
   * <p>The unique identifier of the resource.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>Type of the resource, which is the product (for example, <code>SaaSProduct</code>, <code>AmiProduct</code>, <code>ContainerProduct</code>).</p>
   * @public
   */
  type: string | undefined;

  /**
   * <p>The name of the product.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Whether the product is deployed on AWS (for example, <code>DEPLOYED</code>).</p>
   * @public
   */
  deployedOnAws?: string | undefined;
}

/**
 * <p>A summary of the proposal received from the proposer.</p>
 * @public
 */
export interface AgreementApprovalProposalSummary {
  /**
   * <p>The unique identifier of the offer in AWS Marketplace.</p>
   * @public
   */
  offerId: string | undefined;

  /**
   * <p>A unique identifier for the offer set containing this offer.</p>
   * @public
   */
  offerSetId?: string | undefined;

  /**
   * <p>The list of resources involved in the agreement.</p>
   * @public
   */
  resources?: AgreementApprovalResource[] | undefined;

  /**
   * <p>The visibility of the offer. Valid values are <code>PUBLIC</code> and <code>PRIVATE</code>.</p>
   * @public
   */
  visibilityScope: OfferVisibilityScope | undefined;
}

/**
 * <p>Details of the party proposing the agreement terms. This is commonly the seller for <code>PurchaseAgreement</code>.</p>
 * @public
 */
export interface AgreementApprovalProposer {
  /**
   * <p>The AWS account ID of the proposer.</p>
   * @public
   */
  accountId: string | undefined;

  /**
   * <p>The legal name of the proposer.</p>
   * @public
   */
  legalName: string | undefined;
}

/**
 * <p>The account that started an agreement approval.</p>
 * @public
 */
export interface AgreementApprovalRequester {
  /**
   * <p>The AWS account ID of the requester, which is the buyer of the agreement request.</p>
   * @public
   */
  accountId: string | undefined;
}

/**
 * <p>Summary view of an agreement approval.</p>
 * @public
 */
export interface AgreementApprovalSummary {
  /**
   * <p>The type of the agreement approval. The only value is <code>BUYER_AGREEMENT_APPROVAL</code>, an approval that the buyer's organization requires before the agreement request can be accepted.</p>
   * @public
   */
  approvalType: AgreementApprovalType | undefined;

  /**
   * <p>The unique identifier of the agreement request that the agreement approval is for.</p>
   * @public
   */
  agreementRequestId: string | undefined;

  /**
   * <p>The unique identifier of the agreement approval.</p>
   * @public
   */
  agreementApprovalId: string | undefined;

  /**
   * <p>The descriptive name of the agreement approval.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The current status of the agreement approval. Possible values include <code>PENDING_APPROVAL</code>, <code>APPROVED</code>, <code>REJECTED</code>, <code>EXPIRED</code>, and <code>CANCELLED</code>.</p>
   * @public
   */
  status: AgreementApprovalStatus | undefined;

  /**
   * <p>The date and time when the agreement approval was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the agreement approval was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The date and time when approvers could start acting on the agreement approval.</p>
   * @public
   */
  startedAt?: Date | undefined;

  /**
   * <p>The date and time when the agreement approval expires if it isn't approved or rejected.</p>
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * <p>The date and time by which the agreement approval must be completed.</p>
   * @public
   */
  approvalNeededBy: Date | undefined;
}

/**
 * <p>Summary view of an agreement cancellation request.</p>
 * @public
 */
export interface AgreementCancellationRequestSummary {
  /**
   * <p>The unique identifier of the cancellation request.</p>
   * @public
   */
  agreementCancellationRequestId?: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with this cancellation request.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The current status of the cancellation request. Possible values include <code>PENDING_APPROVAL</code>, <code>APPROVED</code>, <code>REJECTED</code>, <code>CANCELLED</code>, and <code>VALIDATION_FAILED</code>.</p>
   * @public
   */
  status?: AgreementCancellationRequestStatus | undefined;

  /**
   * <p>The reason code provided for the cancellation.</p>
   * @public
   */
  reasonCode?: AgreementCancellationRequestReasonCode | undefined;

  /**
   * <p>The type of agreement.</p>
   * @public
   */
  agreementType?: string | undefined;

  /**
   * <p>The catalog in which the agreement was created.</p>
   * @public
   */
  catalog?: string | undefined;

  /**
   * <p>The date and time when the cancellation request was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time when the cancellation request was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>The list of resources involved in the agreement.</p>
 * @public
 */
export interface Resource {
  /**
   * <p>The unique identifier of the resource.</p> <note> <p>We mention the term resource, which is most commonly a product, so a <code>resourceId</code> is also a <code>productId</code>.</p> </note>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>Type of the resource, which is the product (for example, <code>SaaSProduct</code>, <code>AmiProduct</code>, <code>ContainerProduct</code>).</p>
   * @public
   */
  type?: string | undefined;
}

/**
 * <p>Represents an entitlement associated with an agreement, including the provisioning status, resource, and type.</p>
 * @public
 */
export interface AgreementEntitlement {
  /**
   * <p>The resource that the entitlement is provisioned to, such as a product.</p>
   * @public
   */
  resource?: Resource | undefined;

  /**
   * <p>The type of entitlement.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>A short-lived token required by acceptors to register their account with the product provider. The token is only valid for 30 minutes after creation and is only applicable for purchase agreements.</p>
   * @public
   */
  registrationToken?: string | undefined;

  /**
   * <p>The current state of an entitlement.</p>
   * @public
   */
  status?: AgreementEntitlementStatus | undefined;

  /**
   * <p>Provides more information about the status of an entitlement.</p>
   * @public
   */
  statusReasonCode?: AgreementEntitlementStatusReasonCode | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the AWS License Manager license associated with the entitlement.</p>
   * @public
   */
  licenseArn?: string | undefined;
}

/**
 * <p>The billing period for an invoice, specified by month and year.</p>
 * @public
 */
export interface InvoiceBillingPeriod {
  /**
   * <p>The billing period month. Valid range: 1-12.</p>
   * @public
   */
  month: number | undefined;

  /**
   * <p>The billing period year.</p>
   * @public
   */
  year: number | undefined;
}

/**
 * <p>The entity responsible for issuing the invoice.</p>
 * @public
 */
export interface InvoicingEntity {
  /**
   * <p>Legal name of the entity issuing the invoice.</p>
   * @public
   */
  legalName?: string | undefined;

  /**
   * <p>The branch where the issuing entity is operating from.</p>
   * @public
   */
  branchName?: string | undefined;
}

/**
 * <p>Monetary amounts associated with an invoice line item group.</p>
 * @public
 */
export interface PricingCurrencyAmount {
  /**
   * <p>The monetary amount before tax.</p>
   * @public
   */
  amount?: string | undefined;

  /**
   * <p>The maximum refundable amount as a string representation of a decimal number.</p>
   * @public
   */
  maxAdjustmentAmount?: string | undefined;

  /**
   * <p>The 3-letter ISO 4217 currency code (for example, <code>USD</code>, <code>EUR</code>, <code>JPY</code>).</p>
   * @public
   */
  currencyCode?: string | undefined;
}

/**
 * <p>A summary of grouped billing data for an agreement invoice line item.</p>
 * @public
 */
export interface AgreementInvoiceLineItemGroupSummary {
  /**
   * <p>The unique identifier of the agreement.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The identifier of the invoice for this group.</p>
   * @public
   */
  invoiceId?: string | undefined;

  /**
   * <p>Monetary amounts for this invoice group.</p>
   * @public
   */
  pricingCurrencyAmount?: PricingCurrencyAmount | undefined;

  /**
   * <p>The billing period associated with this group.</p>
   * @public
   */
  invoiceBillingPeriod?: InvoiceBillingPeriod | undefined;

  /**
   * <p>The timestamp when the invoice containing this group was created.</p>
   * @public
   */
  issuedTime?: Date | undefined;

  /**
   * <p>The type of invoice. Valid values are <code>INVOICE</code> and <code>CREDIT_MEMO</code>.</p>
   * @public
   */
  invoiceType?: InvoiceType | undefined;

  /**
   * <p>The entity that issues the invoice.</p>
   * @public
   */
  invoicingEntity?: InvoicingEntity | undefined;
}

/**
 * <p>A summary of the proposal received from the proposer.</p>
 * @public
 */
export interface ProposalSummary {
  /**
   * <p>The list of resources involved in the agreement. The list is empty for a <code>PrincipalPurchaseAgreement</code>, which covers no resources.</p>
   * @public
   */
  resources?: Resource[] | undefined;

  /**
   * <p>The unique identifier of the offer in AWS Marketplace. This field is present only for a <code>PurchaseAgreement</code>.</p>
   * @public
   */
  offerId?: string | undefined;

  /**
   * <p>A unique identifier for the offer set containing this offer. All agreements created from offers in this set include this identifier as context. This field is present only for a <code>PurchaseAgreement</code>.</p>
   * @public
   */
  offerSetId?: string | undefined;

  /**
   * <p>The unique identifier of the principal offer that the agreement comes from. This field is present only for a <code>PrincipalPurchaseAgreement</code>.</p>
   * @public
   */
  principalOfferId?: string | undefined;
}

/**
 * <p>Summary view of an agreement request.</p>
 * @public
 */
export interface AgreementRequestSummary {
  /**
   * <p>The unique identifier of the agreement request.</p>
   * @public
   */
  agreementRequestId?: string | undefined;

  /**
   * <p>The type of agreement (for example, <code>PurchaseAgreement</code>).</p>
   * @public
   */
  agreementType?: string | undefined;

  /**
   * <p>The current status of the agreement request. Possible values include <code>DRAFT</code>, <code>PENDING_APPROVAL</code>, <code>APPROVED</code>, <code>ACCEPTED</code>, <code>REJECTED</code>, and <code>CANCELLED</code>.</p>
   * @public
   */
  status?: AgreementRequestStatus | undefined;

  /**
   * <p>The unique identifier of the agreement that the agreement request is for.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>A summary of the proposal received from the proposer.</p>
   * @public
   */
  proposalSummary?: ProposalSummary | undefined;
}

/**
 * <p>A subset of terms proposed by the proposer, which have been requested by the acceptor as part of the agreement request.</p>
 * @public
 */
export type AgreementRequestTerm =
  | AgreementRequestTerm.ByolPricingTermMember
  | AgreementRequestTerm.CommitmentTermMember
  | AgreementRequestTerm.ConfigurableUpfrontPricingTermMember
  | AgreementRequestTerm.DiscountPricingTermMember
  | AgreementRequestTerm.FixedUpfrontPricingTermMember
  | AgreementRequestTerm.FreeTrialPricingTermMember
  | AgreementRequestTerm.LegalTermMember
  | AgreementRequestTerm.NetPaymentTermMember
  | AgreementRequestTerm.PaymentScheduleTermMember
  | AgreementRequestTerm.RecurringPaymentTermMember
  | AgreementRequestTerm.RenewalTermMember
  | AgreementRequestTerm.SupportTermMember
  | AgreementRequestTerm.UsageBasedPricingTermMember
  | AgreementRequestTerm.ValidityTermMember
  | AgreementRequestTerm.VariablePaymentTermMember
  | AgreementRequestTerm.$UnknownMember;

/**
 * @public
 */
export namespace AgreementRequestTerm {
  /**
   * <p>Defines the list of text agreements proposed to the acceptors. An example is the end user license agreement (EULA).</p>
   * @public
   */
  export interface LegalTermMember {
    legalTerm: LegalTerm;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines the customer support available for the acceptors when they purchase the software.</p>
   * @public
   */
  export interface SupportTermMember {
    legalTerm?: never;
    supportTerm: SupportTerm;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines that on graceful expiration of the agreement (when the agreement ends on its pre-defined end date), a new agreement will be created using the accepted terms on the existing agreement. In other words, the agreement will be renewed. Presence of <code>RenewalTerm</code> in the offer document means that auto-renewal is allowed. The acceptor will have the option to accept or decline auto-renewal at the offer acceptance/agreement creation. The acceptor can also change this flag from <code>True</code> to <code>False</code> or <code>False</code> to <code>True</code>, within the limits set by <code>LockoutPeriod</code> and <code>MaxRenewals</code>. Setting the flag to <code>True</code> doesn't by itself guarantee that the agreement renews, because the proposer can also opt out.</p>
   * @public
   */
  export interface RenewalTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm: RenewalTerm;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a usage-based pricing model (typically, pay-as-you-go pricing), where the customers are charged based on product usage.</p>
   * @public
   */
  export interface UsageBasedPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm: UsageBasedPricingTerm;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a prepaid payment model that allows buyers to configure the entitlements they want to purchase and the duration.</p>
   * @public
   */
  export interface ConfigurableUpfrontPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm: ConfigurableUpfrontPricingTerm;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Enables you and your customers to move your existing agreements to AWS Marketplace. The customer won't be charged for product usage in AWS Marketplace because they already paid for the product outside of AWS Marketplace.</p>
   * @public
   */
  export interface ByolPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm: ByolPricingTerm;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a pricing model where customers are charged a fixed recurring price at the end of each billing period.</p>
   * @public
   */
  export interface RecurringPaymentTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm: RecurringPaymentTerm;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines the conditions that will keep an agreement created from this offer valid.</p>
   * @public
   */
  export interface ValidityTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm: ValidityTerm;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines an installment-based pricing model where customers are charged a fixed price on different dates during the agreement validity period. This is used most commonly for flexible payment schedule pricing.</p>
   * @public
   */
  export interface PaymentScheduleTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm: PaymentScheduleTerm;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a short-term free pricing model where the buyers aren't charged anything within a specified limit.</p>
   * @public
   */
  export interface FreeTrialPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm: FreeTrialPricingTerm;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a pre-paid pricing model where the customers are charged a fixed upfront amount.</p>
   * @public
   */
  export interface FixedUpfrontPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm: FixedUpfrontPricingTerm;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines a payment model where sellers can submit variable payment requests up to a maximum charge amount, with configurable approval strategies and expiration timelines.</p>
   * @public
   */
  export interface VariablePaymentTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm: VariablePaymentTerm;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines the net payment due period for the agreement, specifying when payment is due after an invoice is issued.</p>
   * @public
   */
  export interface NetPaymentTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm: NetPaymentTerm;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>The percentage discounts that a <code>PrincipalPurchaseAgreement</code> applies to the buyer's base-offer prices for the covered products and dimensions.</p>
   * @public
   */
  export interface DiscountPricingTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm: DiscountPricingTerm;
    commitmentTerm?: never;
    $unknown?: never;
  }

  /**
   * <p>Defines the total pre-tax amount that the acceptor commits to spend over the duration of the agreement. Charges under the other accepted terms count toward the commitment. If those charges' total is less than the commitment by the end of the agreement, the acceptor is billed for the difference.</p>
   * @public
   */
  export interface CommitmentTermMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm: CommitmentTerm;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    legalTerm?: never;
    supportTerm?: never;
    renewalTerm?: never;
    usageBasedPricingTerm?: never;
    configurableUpfrontPricingTerm?: never;
    byolPricingTerm?: never;
    recurringPaymentTerm?: never;
    validityTerm?: never;
    paymentScheduleTerm?: never;
    freeTrialPricingTerm?: never;
    fixedUpfrontPricingTerm?: never;
    variablePaymentTerm?: never;
    netPaymentTerm?: never;
    discountPricingTerm?: never;
    commitmentTerm?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    legalTerm: (value: LegalTerm) => T;
    supportTerm: (value: SupportTerm) => T;
    renewalTerm: (value: RenewalTerm) => T;
    usageBasedPricingTerm: (value: UsageBasedPricingTerm) => T;
    configurableUpfrontPricingTerm: (value: ConfigurableUpfrontPricingTerm) => T;
    byolPricingTerm: (value: ByolPricingTerm) => T;
    recurringPaymentTerm: (value: RecurringPaymentTerm) => T;
    validityTerm: (value: ValidityTerm) => T;
    paymentScheduleTerm: (value: PaymentScheduleTerm) => T;
    freeTrialPricingTerm: (value: FreeTrialPricingTerm) => T;
    fixedUpfrontPricingTerm: (value: FixedUpfrontPricingTerm) => T;
    variablePaymentTerm: (value: VariablePaymentTerm) => T;
    netPaymentTerm: (value: NetPaymentTerm) => T;
    discountPricingTerm: (value: DiscountPricingTerm) => T;
    commitmentTerm: (value: CommitmentTerm) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Represents an entitlement associated with an agreement.</p>
 * @public
 */
export interface Entitlement {
  /**
   * <p>The Amazon Resource Name (ARN) of the AWS License Manager license associated with the entitlement.</p>
   * @public
   */
  licenseArn?: string | undefined;
}

/**
 * <p>Details of the party proposing the agreement terms,. This is commonly the seller for <code>PurchaseAgreement</code>. </p>
 * @public
 */
export interface Proposer {
  /**
   * <p>The AWS account ID of the proposer.</p>
   * @public
   */
  accountId?: string | undefined;
}

/**
 * <p>A summary of the agreement, including top-level attributes (for example, the agreement ID, proposer, and acceptor).</p>
 * @public
 */
export interface AgreementViewSummary {
  /**
   * <p>The unique identifier of the agreement.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The date and time that the agreement was accepted.</p>
   * @public
   */
  acceptanceTime?: Date | undefined;

  /**
   * <p>The date and time when the agreement starts.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>The date and time when the agreement ends. The field is <code>null</code> for pay-as-you-go agreements, which don't have end dates.</p>
   * @public
   */
  endTime?: Date | undefined;

  /**
   * <p>The date and time when the agreement was last updated. An agreement is updated when any of its attributes or accepted terms change. Amendments, renewals, and a party changing whether the agreement renews are all examples.</p> <p>Use the <code>BeforeLastUpdateTime</code> and <code>AfterLastUpdateTime</code> filters to search on this value, and <code>LastUpdateTime</code> as the <code>SortBy</code> value to sort by it. Sorting by <code>LastUpdateTime</code> is supported only when <code>PartyType</code> is <code>Proposer</code>.</p>
   * @public
   */
  lastUpdateTime?: Date | undefined;

  /**
   * <p>The type of agreement.</p>
   * @public
   */
  agreementType?: string | undefined;

  /**
   * <p>Details of the party accepting the agreement terms. This is commonly the buyer for <code>PurchaseAgreement.</code> </p>
   * @public
   */
  acceptor?: Acceptor | undefined;

  /**
   * <p>Details of the party proposing the agreement terms, most commonly the seller for <code>PurchaseAgreement</code>.</p>
   * @public
   */
  proposer?: Proposer | undefined;

  /**
   * <p>A summary of the proposal</p>
   * @public
   */
  proposalSummary?: ProposalSummary | undefined;

  /**
   * <p>The current status of the agreement. </p>
   * @public
   */
  status?: AgreementStatus | undefined;

  /**
   * <p>A list of entitlements associated with the agreement.</p>
   * @public
   */
  entitlements?: Entitlement[] | undefined;

  /**
   * <p>The unique identifier of the very first agreement in a chain of related agreements, such as renewals or replacements. It stays the same across all agreements in that chain, which lets you trace an agreement back to the original. You can also use it as the <code>InitialAgreementId</code> filter value to return every agreement in the same chain.</p>
   * @public
   */
  initialAgreementId?: string | undefined;

  /**
   * <p>The behavior of the agreement when it reaches its end date. The field is <code>null</code> for agreements that have no end date, because those agreements never reach an end time.</p> <p>Types include:</p> <ul> <li> <p> <code>RENEW</code> – A new agreement is created from the accepted terms of this agreement.</p> </li> <li> <p> <code>REPLACE</code> – A new agreement is created from a different offer than the one this agreement was created from. This happens, for example, when a private offer reaches its end date and the acceptor transitions to the public offer for the product.</p> </li> <li> <p> <code>EXPIRE</code> – The agreement ends and isn't renewed or replaced.</p> </li> </ul>
   * @public
   */
  endTimeBehaviorType?: EndTimeBehaviorType | undefined;

  /**
   * <p>The reason why the agreement doesn't renew at its end date. The field is <code>null</code> when the agreement renews.</p> <p>More than one reason can apply to the same agreement. When that happens, the operation returns only one reason code, and <code>PROPOSER_RENEW_OPTED_OUT</code> takes precedence over all others.</p> <p>The <code>EnableAutoRenew</code> field reflects only the acceptor's preference, and doesn't reflect the other reasons an agreement might not renew.</p> <p>Reason codes include:</p> <ul> <li> <p> <code>PROPOSER_RENEW_OPTED_OUT</code> – The proposer opted out of renewing the agreement.</p> </li> <li> <p> <code>ACCEPTOR_RENEW_OPTED_OUT</code> – The acceptor opted out of renewing the agreement.</p> </li> <li> <p> <code>NO_RENEWAL_TERM</code> – The accepted terms of the agreement don't include a renewal term, which is required for an agreement to renew.</p> </li> <li> <p> <code>RENEWAL_LIMIT_EXHAUSTED</code> – The agreement reached the maximum number of renewals allowed by its renewal term.</p> </li> </ul>
   * @public
   */
  endTimeBehaviorReasonCode?: EndTimeBehaviorReasonCode | undefined;

  /**
   * <p>The date and time when the free trial of the agreement ends. This field is present only when the agreement includes a free trial.</p> <p>For an agreement that includes both a free trial and usage-based pricing, the agreement converts to paid usage at this time.</p>
   * @public
   */
  freeTrialEndTime?: Date | undefined;

  /**
   * <p>The types of contact information on file for the agreement. For example, <code>ACCEPTOR</code> indicates that the acceptor's contact information is on file, which you can retrieve with <code>GetAgreementContacts</code>.</p>
   * @public
   */
  includesContactOfType?: ContactType[] | undefined;
}

/**
 * <p>The decision of the administrators of the buyer's AWS organization. The management account or a delegated administrator of the organization makes this decision.</p>
 * @public
 */
export interface AwsOrganizationApproverOutcome {
  /**
   * <p>The note that the approver provided with the decision.</p>
   * @public
   */
  note?: string | undefined;

  /**
   * <p>The decision status of the approver. Possible values include <code>QUEUED</code>, <code>PENDING_APPROVAL</code>, <code>APPROVED</code>, <code>REJECTED</code>, <code>EXPIRED</code>, and <code>SKIPPED</code>.</p>
   * @public
   */
  status: ApproverOutcomeStatus | undefined;

  /**
   * <p>The date and time when the decision was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The unique identifier of this approver in the agreement approval.</p>
   * @public
   */
  approverOutcomeId?: string | undefined;

  /**
   * <p>The purchase order references that the approver provided with the decision.</p>
   * @public
   */
  purchaseOrders?: AgreementApprovalPurchaseOrder[] | undefined;
}

/**
 * <p>The identity of a caller.</p>
 * @public
 */
export interface CallerIdentity {
  /**
   * <p>The ARN of the IAM principal that made the call.</p>
   * @public
   */
  principalArn: string | undefined;
}

/**
 * <p>The decision of an approver who is identified by an email address.</p>
 * @public
 */
export interface EmailApproverOutcome {
  /**
   * <p>The note that the approver provided with the decision.</p>
   * @public
   */
  note?: string | undefined;

  /**
   * <p>The decision status of the approver. Possible values include <code>QUEUED</code>, <code>PENDING_APPROVAL</code>, <code>APPROVED</code>, <code>REJECTED</code>, <code>EXPIRED</code>, and <code>SKIPPED</code>.</p>
   * @public
   */
  status: ApproverOutcomeStatus | undefined;

  /**
   * <p>The date and time when the decision was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The unique identifier of this approver in the agreement approval. An administrator of the buyer's AWS organization passes it as <code>approverOutcomeIdToOverride</code> to decide on the approver's behalf.</p>
   * @public
   */
  approverOutcomeId?: string | undefined;

  /**
   * <p>The email address of the approver.</p>
   * @public
   */
  emailAddress: string | undefined;

  /**
   * <p>The name of the approver.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The purchase order references that the approver provided with the decision.</p>
   * @public
   */
  purchaseOrders?: AgreementApprovalPurchaseOrder[] | undefined;

  /**
   * <p>The identity that decided on the approver's behalf. This field is empty unless an administrator of the buyer's AWS organization decided for the approver.</p>
   * @public
   */
  overriddenBy?: CallerIdentity | undefined;
}

/**
 * <p>The decision of a procurement system.</p>
 * @public
 */
export interface ProcurementToolApproverOutcome {
  /**
   * <p>The note that the approver provided with the decision.</p>
   * @public
   */
  note?: string | undefined;

  /**
   * <p>The decision status of the approver. Possible values include <code>QUEUED</code>, <code>PENDING_APPROVAL</code>, <code>APPROVED</code>, <code>REJECTED</code>, <code>EXPIRED</code>, and <code>SKIPPED</code>.</p>
   * @public
   */
  status: ApproverOutcomeStatus | undefined;

  /**
   * <p>The date and time when the decision was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The unique identifier of this approver in the agreement approval. An administrator of the buyer's AWS organization passes it as <code>approverOutcomeIdToOverride</code> to decide on the approver's behalf.</p>
   * @public
   */
  approverOutcomeId?: string | undefined;

  /**
   * <p>The name of the procurement system.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The purchase order references that the approver provided with the decision.</p>
   * @public
   */
  purchaseOrders?: AgreementApprovalPurchaseOrder[] | undefined;

  /**
   * <p>The identity that decided on the procurement system's behalf. This field is empty unless an administrator of the buyer's AWS organization decided for the procurement system.</p>
   * @public
   */
  overriddenBy?: CallerIdentity | undefined;
}

/**
 * <p>An approver in an agreement approval and the approver's decision.</p>
 * @public
 */
export type ApproverOutcome =
  | ApproverOutcome.AwsOrganizationApproverOutcomeMember
  | ApproverOutcome.EmailApproverOutcomeMember
  | ApproverOutcome.ProcurementToolApproverOutcomeMember
  | ApproverOutcome.$UnknownMember;

/**
 * @public
 */
export namespace ApproverOutcome {
  /**
   * <p>The decision of an approver who is identified by an email address.</p>
   * @public
   */
  export interface EmailApproverOutcomeMember {
    emailApproverOutcome: EmailApproverOutcome;
    procurementToolApproverOutcome?: never;
    awsOrganizationApproverOutcome?: never;
    $unknown?: never;
  }

  /**
   * <p>The decision of a procurement system.</p>
   * @public
   */
  export interface ProcurementToolApproverOutcomeMember {
    emailApproverOutcome?: never;
    procurementToolApproverOutcome: ProcurementToolApproverOutcome;
    awsOrganizationApproverOutcome?: never;
    $unknown?: never;
  }

  /**
   * <p>The decision of the administrators of the buyer's AWS organization.</p>
   * @public
   */
  export interface AwsOrganizationApproverOutcomeMember {
    emailApproverOutcome?: never;
    procurementToolApproverOutcome?: never;
    awsOrganizationApproverOutcome: AwsOrganizationApproverOutcome;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    emailApproverOutcome?: never;
    procurementToolApproverOutcome?: never;
    awsOrganizationApproverOutcome?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    emailApproverOutcome: (value: EmailApproverOutcome) => T;
    procurementToolApproverOutcome: (value: ProcurementToolApproverOutcome) => T;
    awsOrganizationApproverOutcome: (value: AwsOrganizationApproverOutcome) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>An individual entry in a batch billing adjustment request, specifying the invoice and adjustment details.</p>
 * @public
 */
export interface BatchCreateBillingAdjustmentRequestEntry {
  /**
   * <p>The unique identifier of the agreement associated with the invoice.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>The identifier of the original invoice to adjust.</p>
   * @public
   */
  originalInvoiceId: string | undefined;

  /**
   * <p>The adjustment amount as a string representation of a decimal number in the currency of the invoice.</p>
   * @public
   */
  adjustmentAmount: string | undefined;

  /**
   * <p>The 3-letter ISO 4217 currency code for the adjustment amount. Must match the currency code of the offer associated with the agreement (e.g., <code>USD</code>).</p>
   * @public
   */
  currencyCode: string | undefined;

  /**
   * <p>The reason code for the billing adjustment.</p>
   * @public
   */
  adjustmentReasonCode: BillingAdjustmentReasonCode | undefined;

  /**
   * <p>An optional detailed description of the adjustment reason.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  clientToken: string | undefined;
}

/**
 * @public
 */
export interface BatchCreateBillingAdjustmentRequestInput {
  /**
   * <p>A list of billing adjustment request entries. Each entry specifies the invoice and adjustment details.</p>
   * @public
   */
  billingAdjustmentRequestEntries: BatchCreateBillingAdjustmentRequestEntry[] | undefined;
}

/**
 * <p>An error for a billing adjustment request entry that failed validation.</p>
 * @public
 */
export interface BatchCreateBillingAdjustmentError {
  /**
   * <p>The error code indicating the reason for failure.</p>
   * @public
   */
  code: BillingAdjustmentErrorCode | undefined;

  /**
   * <p>A human-readable message describing the error.</p>
   * @public
   */
  message: string | undefined;

  /**
   * <p>The client token of the request entry that failed.</p>
   * @public
   */
  clientToken: string | undefined;
}

/**
 * <p>A successfully created billing adjustment request item.</p>
 * @public
 */
export interface BatchCreateBillingAdjustmentItem {
  /**
   * <p>The unique identifier of the created billing adjustment request.</p>
   * @public
   */
  billingAdjustmentRequestId: string | undefined;

  /**
   * <p>The client token provided in the corresponding request entry.</p>
   * @public
   */
  clientToken: string | undefined;
}

/**
 * @public
 */
export interface BatchCreateBillingAdjustmentRequestOutput {
  /**
   * <p>A list of successfully created billing adjustment items, each containing the <code>billingAdjustmentRequestId</code> and <code>clientToken</code>.</p>
   * @public
   */
  items: BatchCreateBillingAdjustmentItem[] | undefined;

  /**
   * <p>A list of errors for entries that failed validation, each containing the <code>clientToken</code>, error <code>code</code>, and <code>message</code>.</p>
   * @public
   */
  errors: BatchCreateBillingAdjustmentError[] | undefined;
}

/**
 * @public
 */
export interface CancelAgreementInput {
  /**
   * <p>The unique identifier of the agreement.</p>
   * @public
   */
  agreementId: string | undefined;
}

/**
 * @public
 */
export interface CancelAgreementOutput {}

/**
 * @public
 */
export interface CancelAgreementCancellationRequestInput {
  /**
   * <p>The unique identifier of the agreement associated with the cancellation request.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>The unique identifier of the cancellation request to cancel.</p>
   * @public
   */
  agreementCancellationRequestId: string | undefined;

  /**
   * <p>A required message explaining why the cancellation request is being withdrawn (1-2000 characters).</p>
   * @public
   */
  cancellationReason: string | undefined;
}

/**
 * @public
 */
export interface CancelAgreementCancellationRequestOutput {
  /**
   * <p>The unique identifier of the cancelled cancellation request.</p>
   * @public
   */
  agreementCancellationRequestId?: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with this cancellation request.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The original reason code provided when the cancellation request was created.</p>
   * @public
   */
  reasonCode?: AgreementCancellationRequestReasonCode | undefined;

  /**
   * <p>The detailed description of the original cancellation reason, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The updated status of the cancellation request, which is <code>CANCELLED</code>.</p>
   * @public
   */
  status?: AgreementCancellationRequestStatus | undefined;

  /**
   * <p>A message providing additional context about the cancellation request status.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The date and time when the cancellation request was originally created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time when the cancellation request was cancelled.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface CancelAgreementPaymentRequestInput {
  /**
   * <p>The unique identifier of the payment request to cancel.</p>
   * @public
   */
  paymentRequestId: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with the payment request.</p>
   * @public
   */
  agreementId: string | undefined;
}

/**
 * @public
 */
export interface CancelAgreementPaymentRequestOutput {
  /**
   * <p>The unique identifier of the cancelled payment request.</p>
   * @public
   */
  paymentRequestId?: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with this payment request.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The updated status of the payment request, which is <code>CANCELLED</code>.</p>
   * @public
   */
  status?: PaymentRequestStatus | undefined;

  /**
   * <p>The descriptive name of the payment request.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The detailed description of the payment request, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The amount that was requested to be charged.</p>
   * @public
   */
  chargeAmount?: string | undefined;

  /**
   * <p>The currency code for the charge amount.</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>The date and time when the payment request was originally created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time when the payment request was cancelled.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface CancelAgreementRequestInput {
  /**
   * <p>The unique identifier of the agreement request to cancel.</p>
   * @public
   */
  agreementRequestId: string | undefined;
}

/**
 * @public
 */
export interface CancelAgreementRequestOutput {}

/**
 * <p>A tagged union that represents the term configuration provided by the acceptor. Only one configuration is accepted per term.</p>
 * @public
 */
export type RequestedTermConfiguration =
  | RequestedTermConfiguration.ConfigurableUpfrontPricingTermConfigurationMember
  | RequestedTermConfiguration.RenewalTermConfigurationMember
  | RequestedTermConfiguration.VariablePaymentTermConfigurationMember
  | RequestedTermConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace RequestedTermConfiguration {
  /**
   * <p>Defines a prepaid payment model that allows buyers to configure the entitlements they want to purchase and the duration.</p>
   * @public
   */
  export interface ConfigurableUpfrontPricingTermConfigurationMember {
    configurableUpfrontPricingTermConfiguration: ConfigurableUpfrontPricingTermConfiguration;
    renewalTermConfiguration?: never;
    variablePaymentTermConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Additional parameters specified by the acceptor while accepting the term.</p>
   * @public
   */
  export interface RenewalTermConfigurationMember {
    configurableUpfrontPricingTermConfiguration?: never;
    renewalTermConfiguration: RenewalTermConfiguration;
    variablePaymentTermConfiguration?: never;
    $unknown?: never;
  }

  /**
   * <p>Additional parameters specified by the acceptor while accepting the variable payment term.</p>
   * @public
   */
  export interface VariablePaymentTermConfigurationMember {
    configurableUpfrontPricingTermConfiguration?: never;
    renewalTermConfiguration?: never;
    variablePaymentTermConfiguration: VariablePaymentTermConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    configurableUpfrontPricingTermConfiguration?: never;
    renewalTermConfiguration?: never;
    variablePaymentTermConfiguration?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    configurableUpfrontPricingTermConfiguration: (value: ConfigurableUpfrontPricingTermConfiguration) => T;
    renewalTermConfiguration: (value: RenewalTermConfiguration) => T;
    variablePaymentTermConfiguration: (value: VariablePaymentTermConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Defines what is being accepted as part of the agreement creation or update request, and it includes their configurations.</p>
 * @public
 */
export interface RequestedTerm {
  /**
   * <p>The unique identifier of the term in the agreement proposal.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>Additional configuration for the requested terms. This configuration is applicable only to the terms that accept a customer-provided configuration, such as <code>ConfigurableUpfrontPricingTerm</code>.</p>
   * @public
   */
  configuration?: RequestedTermConfiguration | undefined;
}

/**
 * <p>Configuration controls for tax estimation in the agreement request.</p>
 * @public
 */
export interface TaxConfiguration {
  /**
   * <p>Toggle to estimate tax as part of the response. Values include <code>ENABLED</code> and <code>DISABLED</code>. Default is <code>DISABLED</code>.</p>
   * @public
   */
  taxEstimation?: TaxEstimation | undefined;
}

/**
 * @public
 */
export interface CreateAgreementRequestInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The purpose and desired outcome of the agreement request. This is a required parameter that determines how the agreement request is processed.</p> <ul> <li> <p> <code>NEW</code> – Creates a new agreement for terms in the request.</p> </li> <li> <p> <code>AMEND</code> – Modifies an existing agreement with terms that are accepted in the request.</p> </li> <li> <p> <code>REPLACE</code> – Creates a new agreement with accepted terms and replaces the existing agreement.</p> </li> </ul>
   * @public
   */
  intent: Intent | undefined;

  /**
   * <p>A list of terms that define what is being accepted as part of the agreement. Some terms require configuration.</p>
   * @public
   */
  requestedTerms: RequestedTerm[] | undefined;

  /**
   * <p>The agreement's identifier that the request acts upon.</p> <important> <p> This parameter is required for all non-<code>NEW</code> intents (i.e., <code>AMEND</code> or <code>REPLACE</code>). Don't provide this parameter if the intent is <code>NEW</code>. </p> </important>
   * @public
   */
  sourceAgreementIdentifier?: string | undefined;

  /**
   * <p>The agreement proposal signed by the proposer. The proposal includes the requested resources and the terms that outline an agreement outcome.</p> <important> <p> This parameter is required if the intent is not <code>AMEND</code>.</p> </important>
   * @public
   */
  agreementProposalIdentifier?: string | undefined;

  /**
   * <p>Configuration for tax estimation in the agreement request response.</p>
   * @public
   */
  taxConfiguration?: TaxConfiguration | undefined;

  /**
   * <p>The contact information of the acceptor.</p> <important> <p>Don't provide this parameter if the intent is <code>AMEND</code>.</p> </important>
   * @public
   */
  acceptorContact?: AcceptorContact | undefined;
}

/**
 * <p>Represents a single tax breakdown entry with amount, rate, and type.</p>
 * @public
 */
export interface TaxBreakdownItem {
  /**
   * <p>The estimated tax amount.</p>
   * @public
   */
  amount?: string | undefined;

  /**
   * <p>The tax rate, in decimals.</p>
   * @public
   */
  rate?: string | undefined;

  /**
   * <p>The type of tax (for example, VAT, ST, or GST).</p>
   * @public
   */
  type?: string | undefined;
}

/**
 * <p>Provides an aggregated view of estimated tax information.</p>
 * @public
 */
export interface EstimatedTaxes {
  /**
   * <p>A list of tax breakdown information.</p>
   * @public
   */
  breakdown?: TaxBreakdownItem[] | undefined;

  /**
   * <p>The total amount of tax aggregated from the tax breakdown.</p>
   * @public
   */
  totalAmount?: string | undefined;
}

/**
 * <p>Estimated charge for the request.</p>
 * @public
 */
export interface ExpectedCharge {
  /**
   * <p>Unique identifier of the charge for a given agreement.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The date and time when the charge is due to be invoiced. This is available only when the charge date is known.</p>
   * @public
   */
  time?: Date | undefined;

  /**
   * <p>The tax-exclusive amount of the charge. Only available when the charge amount is known.</p>
   * @public
   */
  amount?: string | undefined;

  /**
   * <p>The tax-inclusive amount the acceptor has to pay. The amount is only present for fixed charges.</p>
   * @public
   */
  amountAfterTax?: string | undefined;

  /**
   * <p>Indicates when the charge amount will be incurred. Values include <code>ON_ACCEPTANCE</code> (charged immediately when the agreement request is accepted), <code>BILLING_PERIOD</code> (charged on each billing period), and <code>SCHEDULED</code> (charged at a predetermined future date).</p>
   * @public
   */
  timing?: Timing | undefined;

  /**
   * <p>Provides an aggregated view of estimated tax information for this specific charge.</p>
   * @public
   */
  estimatedTaxes?: EstimatedTaxes | undefined;

  /**
   * <p>The purchase order reference associated with the charge, if any.</p>
   * @public
   */
  purchaseOrderReference?: string | undefined;
}

/**
 * <p>A breakdown of individual charges or line items within a billing or pricing context.</p>
 * @public
 */
export interface ItemizedCharge {
  /**
   * <p>The dimension key as specified in the accepted term.</p>
   * @public
   */
  dimensionKey?: string | undefined;

  /**
   * <p>The requested quantity for this dimension.</p>
   * @public
   */
  newQuantity?: number | undefined;

  /**
   * <p>The existing quantity for this dimension from the source agreement. This value is <code>0</code> for NEW intent.</p>
   * @public
   */
  oldQuantity?: number | undefined;

  /**
   * <p>The identifier of the expected charge that this itemized charge contributes to.</p>
   * @public
   */
  chargeReference?: string | undefined;

  /**
   * <p>The total incremental charge amount for this dimension.</p>
   * @public
   */
  incrementalChargeAmount?: string | undefined;
}

/**
 * <p>The <code>ChargeSummary</code> provides a detailed breakdown of charges that are associated with an agreement request. This is applicable only when a request is created for a <code>PurchaseAgreement</code>.</p> <note> <p>Tax and invoicing fields (such as <code>estimatedTaxes</code>, <code>amountAfterTax</code>, <code>newAgreementValueAfterTax</code>, and <code>invoicingEntity</code>) are returned on a best-effort basis and do not cause the request to fail if unavailable.</p> <p>A <code>null</code> tax amount can have two meanings:</p> <ul> <li> <p>Tax estimation was unavailable at the time of the request.</p> </li> <li> <p>The charge timing is <code>BILLING_PERIOD</code>, so the charge amount is not determined at request time. In this case, the tax breakdown may still include the tax <code>rate</code> and <code>type</code>.</p> </li> </ul> </note>
 * @public
 */
export interface ChargeSummary {
  /**
   * <p>The three-letter currency code for all charges (for example, USD).</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>The total value of the agreement, which includes any amendments.</p>
   * @public
   */
  newAgreementValue?: string | undefined;

  /**
   * <p>Expected new agreement value after estimated taxes are applied.</p>
   * @public
   */
  newAgreementValueAfterTax?: string | undefined;

  /**
   * <p>A list of expected charges for the agreement request.</p>
   * @public
   */
  expectedCharges?: ExpectedCharge[] | undefined;

  /**
   * <p>Provides an aggregated view of estimated tax information for the agreement.</p>
   * @public
   */
  estimatedTaxes?: EstimatedTaxes | undefined;

  /**
   * <p>An itemized list of charges for the agreement request.</p>
   * @public
   */
  itemizedCharges?: ItemizedCharge[] | undefined;

  /**
   * <p>The entity responsible for issuing the invoice.</p>
   * @public
   */
  invoicingEntity?: InvoicingEntity | undefined;
}

/**
 * @public
 */
export interface CreateAgreementRequestOutput {
  /**
   * <p>The unique identifier of the agreement request created. Use this identifier with <code>AcceptAgreementRequest</code> to accept the agreement.</p>
   * @public
   */
  agreementRequestId?: string | undefined;

  /**
   * <p>The type of agreement (for example, <code>PurchaseAgreement</code>).</p>
   * @public
   */
  agreementType?: string | undefined;

  /**
   * <p>Provides details of the charges associated with the agreement request. This is only applicable when a request is created for <code>PurchaseAgreement</code>.</p>
   * @public
   */
  chargeSummary?: ChargeSummary | undefined;

  /**
   * <p>The current status of the agreement request. Possible values include:</p> <ul> <li> <p> <code>DRAFT</code> – The agreement request has been created but not yet submitted for approval.</p> </li> <li> <p> <code>PENDING_APPROVAL</code> – The agreement request is waiting for one or more approvers to decide.</p> </li> <li> <p> <code>APPROVED</code> – All required approvals have been granted, but the agreement request wasn't accepted automatically. Call <code>AcceptAgreementRequest</code> to accept it. If the call fails, its error explains why.</p> </li> <li> <p> <code>ACCEPTED</code> – The agreement request has been accepted and the resulting agreement has been created.</p> </li> <li> <p> <code>REJECTED</code> – At least one approver rejected the agreement request. It won't proceed.</p> </li> <li> <p> <code>CANCELLED</code> – The agreement request was cancelled before completion, by the acceptor or because the acceptor's account left its AWS organization.</p> </li> </ul>
   * @public
   */
  status?: AgreementRequestStatus | undefined;

  /**
   * <p>Indicates whether the agreement request requires approval before it can be accepted. Values are <code>REQUIRED</code> and <code>NOT_REQUIRED</code>.</p>
   * @public
   */
  approvalRequirement?: ApprovalRequirement | undefined;

  /**
   * <p>The date and time when the agreement request was created.</p>
   * @public
   */
  createdAt?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeAgreementInput {
  /**
   * <p>The unique identifier of the agreement.</p>
   * @public
   */
  agreementId: string | undefined;
}

/**
 * <p>The details of the renewal that applies at the end date of an agreement.</p>
 * @public
 */
export interface RenewalSummary {
  /**
   * <p>The unique identifier of the offer that provides the terms for the next renewal cycle. For most renewals, this is the same offer that the agreement was created from.</p>
   * @public
   */
  offerId?: string | undefined;
}

/**
 * <p>The behavior of an agreement when it reaches its end date. For example, whether the agreement renews, and if it doesn't, the reason why.</p>
 * @public
 */
export interface EndTimeBehavior {
  /**
   * <p>The behavior of the agreement when it reaches its end date.</p> <p>Types include:</p> <ul> <li> <p> <code>RENEW</code> – A new agreement is created from the accepted terms of this agreement.</p> </li> <li> <p> <code>REPLACE</code> – A new agreement is created from a different offer than the one this agreement was created from. This happens, for example, when a private offer reaches its end date and the acceptor transitions to the public offer for the product.</p> </li> <li> <p> <code>EXPIRE</code> – The agreement ends and isn't renewed or replaced.</p> </li> </ul>
   * @public
   */
  type: EndTimeBehaviorType | undefined;

  /**
   * <p>The reason why the agreement doesn't renew at its end date. The field is <code>null</code> when the agreement renews.</p> <p>More than one reason can apply to the same agreement. When that happens, the operation returns only one reason code, and <code>PROPOSER_RENEW_OPTED_OUT</code> takes precedence over all others.</p> <p>The <code>EnableAutoRenew</code> field reflects only the acceptor's preference, and doesn't reflect the other reasons an agreement might not renew.</p> <p>Reason codes include:</p> <ul> <li> <p> <code>PROPOSER_RENEW_OPTED_OUT</code> – The proposer opted out of renewing the agreement.</p> </li> <li> <p> <code>ACCEPTOR_RENEW_OPTED_OUT</code> – The acceptor opted out of renewing the agreement.</p> </li> <li> <p> <code>NO_RENEWAL_TERM</code> – The accepted terms of the agreement don't include a renewal term, which is required for an agreement to renew.</p> </li> <li> <p> <code>RENEWAL_LIMIT_EXHAUSTED</code> – The agreement reached the maximum number of renewals allowed by its renewal term.</p> </li> </ul>
   * @public
   */
  reasonCode?: EndTimeBehaviorReasonCode | undefined;

  /**
   * <p>The details of the renewal that applies at the end date of the agreement. This field is present when <code>Type</code> is <code>RENEW</code>. It is also present when <code>ReasonCode</code> is <code>PROPOSER_RENEW_OPTED_OUT</code> or <code>ACCEPTOR_RENEW_OPTED_OUT</code>. In those cases, it identifies the offer that the agreement would otherwise have renewed from. The field is <code>null</code> in all other cases.</p>
   * @public
   */
  renewalSummary?: RenewalSummary | undefined;
}

/**
 * <p>Estimated cost of the agreement.</p>
 * @public
 */
export interface EstimatedCharges {
  /**
   * <p>Defines the currency code for the charge.</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>The total known pre-tax amount the customer has to pay across the lifecycle of the agreement.</p> <note> <p>This is the sum of the upfront and scheduled charges across the agreement's revisions, such as those under <code>ConfigurableUpfrontPricingTerm</code>, <code>FixedUpfrontPricingTerm</code>, and <code>PaymentScheduleTerm</code>. If the accepted terms contain <code>VariablePaymentTerm</code>, this sum also includes that term's <code>maxTotalChargeAmount</code>, which is the maximum possible charge via payment requests, not an actual scheduled or upfront charge.</p> <p>If the accepted terms contain <code>CommitmentTerm</code>, the agreement value is the greater of that sum and the commitment's <code>totalAmount</code>.</p> <p>The agreement value doesn't include charges under <code>UsageBasedPricingTerm</code> or <code>RecurringPaymentTerm</code>, because their value isn't specified upfront.</p> </note>
   * @public
   */
  agreementValue?: string | undefined;
}

/**
 * <p>Contains details about the free trial of an agreement, including when the free trial ends.</p>
 * @public
 */
export interface FreeTrialSummary {
  /**
   * <p>The date and time when the free trial ends. For an agreement that includes both a free trial and usage-based pricing, the agreement converts to paid usage at this time.</p>
   * @public
   */
  trialEndTime?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeAgreementOutput {
  /**
   * <p>The unique identifier of the agreement.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The details of the party accepting the agreement terms. This is commonly the buyer for <code>PurchaseAgreement</code>.</p>
   * @public
   */
  acceptor?: Acceptor | undefined;

  /**
   * <p>The details of the party proposing the agreement terms. This is commonly the seller for <code>PurchaseAgreement</code>.</p>
   * @public
   */
  proposer?: Proposer | undefined;

  /**
   * <p>The date and time when the agreement starts.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>The date and time when the agreement ends. The field is <code>null</code> for pay-as-you-go agreements, which don’t have end dates.</p>
   * @public
   */
  endTime?: Date | undefined;

  /**
   * <p>The date and time the offer was accepted or the agreement was created.</p> <note> <p> <code>AcceptanceTime</code> and <code>StartTime</code> can differ for future dated agreements (FDAs).</p> </note>
   * @public
   */
  acceptanceTime?: Date | undefined;

  /**
   * <p>The type of agreement. Values are <code>PurchaseAgreement</code> or <code>PrincipalPurchaseAgreement</code>.</p>
   * @public
   */
  agreementType?: string | undefined;

  /**
   * <p>The estimated cost of the agreement.</p>
   * @public
   */
  estimatedCharges?: EstimatedCharges | undefined;

  /**
   * <p>A summary of the proposal received from the proposer.</p>
   * @public
   */
  proposalSummary?: ProposalSummary | undefined;

  /**
   * <p>The current status of the agreement.</p> <p>Statuses include:</p> <ul> <li> <p> <code>ACTIVE</code> – The terms of the agreement are active.</p> </li> <li> <p> <code>CANCELLED</code> – The acceptor ended the agreement before the defined end date.</p> </li> <li> <p> <code>EXPIRED</code> – The agreement ended on the defined end date.</p> </li> <li> <p> <code>RENEWED</code> – The agreement was renewed into a new agreement (for example, an auto-renewal).</p> </li> <li> <p> <code>REPLACED</code> – The agreement was replaced using an agreement replacement offer.</p> </li> <li> <p> <code>TERMINATED</code> – The agreement ended before the defined end date because of an AWS termination (for example, a payment failure).</p> </li> </ul>
   * @public
   */
  status?: AgreementStatus | undefined;

  /**
   * <p>The unique identifier of the very first agreement in a chain of related agreements, such as renewals or replacements. It stays the same across all agreements in that chain, which lets you trace an agreement back to the original. When an agreement isn't derived from another agreement, its <code>InitialAgreementId</code> is its own <code>AgreementId</code>.</p>
   * @public
   */
  initialAgreementId?: string | undefined;

  /**
   * <p>The behavior of the agreement when it reaches its end date. For example, whether the agreement renews, and if it doesn't, the reason why.</p> <p>This field is present for every active agreement that has an end date. It is not present for an agreement that has no end date, because such an agreement never reaches an end time. Pay-as-you-go agreements are the most common example. It is also not present for an agreement that is no longer active.</p>
   * @public
   */
  endTimeBehavior?: EndTimeBehavior | undefined;

  /**
   * <p>The free trial details of the agreement. This field is present only when the agreement includes a free trial.</p>
   * @public
   */
  freeTrialSummary?: FreeTrialSummary | undefined;
}

/**
 * @public
 */
export interface GetAgreementApprovalInput {
  /**
   * <p>The unique identifier of the agreement approval to retrieve.</p>
   * @public
   */
  agreementApprovalId: string | undefined;
}

/**
 * <p>A group of approvers, the number of approvals the group requires, and the decision of each approver.</p>
 * @public
 */
export interface BuyerAgreementApprovalGroup {
  /**
   * <p>The number of approvers in the group who must approve.</p>
   * @public
   */
  approvalCriteria: BuyerAgreementApprovalCriteria | undefined;

  /**
   * <p>The approvers in the group and the decision of each one.</p>
   * @public
   */
  approvers: ApproverOutcome[] | undefined;
}

/**
 * <p>A level of an agreement approval, with the decision of each approver.</p>
 * @public
 */
export interface BuyerAgreementApprovalLevel {
  /**
   * <p>The name of the level.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The group of approvers at this level.</p>
   * @public
   */
  groups: BuyerAgreementApprovalGroup[] | undefined;
}

/**
 * <p>The details of an approval that the buyer's organization requires before the agreement request can be accepted, including the approval levels and the decision of each approver.</p>
 * @public
 */
export interface BuyerAgreementApproval {
  /**
   * <p>The type of the agreement approval, which is <code>BUYER_AGREEMENT_APPROVAL</code>.</p>
   * @public
   */
  approvalType: AgreementApprovalType | undefined;

  /**
   * <p>The unique identifier of the agreement approval.</p>
   * @public
   */
  agreementApprovalId: string | undefined;

  /**
   * <p>The descriptive name of the agreement approval.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The unique identifier of the agreement request that the agreement approval is for. Use <code>GetAgreementRequest</code> to retrieve the agreement request details.</p>
   * @public
   */
  agreementRequestId: string | undefined;

  /**
   * <p>The current status of the agreement approval. Possible values include <code>PENDING_APPROVAL</code>, <code>APPROVED</code>, <code>REJECTED</code>, <code>EXPIRED</code>, and <code>CANCELLED</code>.</p>
   * @public
   */
  status: AgreementApprovalStatus | undefined;

  /**
   * <p>The account that started the agreement approval.</p>
   * @public
   */
  requester: AgreementApprovalRequester | undefined;

  /**
   * <p>The date and time when the agreement approval was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the agreement approval was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The date and time when approvers could start acting on the agreement approval.</p>
   * @public
   */
  startedAt?: Date | undefined;

  /**
   * <p>The date and time when the agreement approval expires if it isn't approved or rejected.</p>
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * <p>The date and time by which the agreement approval must be completed.</p>
   * @public
   */
  approvalNeededBy: Date | undefined;

  /**
   * <p>The approval levels, in the order they are evaluated. Approvers at a level can act only after the previous level is approved. Each level lists its approvers and the decision of each one.</p>
   * @public
   */
  levels: BuyerAgreementApprovalLevel[] | undefined;

  /**
   * <p>The approval plan and the note that the requester provided in <code>StartAgreementApprovals</code>.</p>
   * @public
   */
  planInput: BuyerAgreementApprovalPlanInput | undefined;

  /**
   * <p>The details of the party proposing the agreement terms. This is commonly the seller for <code>PurchaseAgreement</code>.</p>
   * @public
   */
  proposer: AgreementApprovalProposer | undefined;

  /**
   * <p>A summary of the proposal received from the proposer.</p>
   * @public
   */
  proposalSummary: AgreementApprovalProposalSummary | undefined;
}

/**
 * @public
 */
export interface GetAgreementApprovalOutput {
  /**
   * <p>The details of the agreement approval, when it is a <code>BUYER_AGREEMENT_APPROVAL</code>.</p>
   * @public
   */
  buyerAgreementApproval?: BuyerAgreementApproval | undefined;
}

/**
 * @public
 */
export interface GetAgreementCancellationRequestInput {
  /**
   * <p>The unique identifier of the cancellation request.</p>
   * @public
   */
  agreementCancellationRequestId: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with the cancellation request.</p>
   * @public
   */
  agreementId: string | undefined;
}

/**
 * @public
 */
export interface GetAgreementCancellationRequestOutput {
  /**
   * <p>The unique identifier of the cancellation request.</p>
   * @public
   */
  agreementCancellationRequestId?: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with this cancellation request. Use <code>DescribeAgreement</code> to retrieve full agreement details.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The reason code provided for the cancellation.</p>
   * @public
   */
  reasonCode?: AgreementCancellationRequestReasonCode | undefined;

  /**
   * <p>The detailed description of the cancellation reason, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The current status of the cancellation request.</p>
   * @public
   */
  status?: AgreementCancellationRequestStatus | undefined;

  /**
   * <p>A message providing additional context about the cancellation request status.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The date and time when the cancellation request was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time when the cancellation request was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetAgreementContactsInput {
  /**
   * <p>The unique identifier of the agreement.</p>
   * @public
   */
  agreementId: string | undefined;
}

/**
 * @public
 */
export interface GetAgreementContactsOutput {
  /**
   * <p>The contact information that the acceptor provided when creating the agreement.</p>
   * @public
   */
  acceptorContact?: AcceptorContact | undefined;
}

/**
 * @public
 */
export interface GetAgreementEntitlementsInput {
  /**
   * <p>The unique identifier of the agreement.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>The maximum number of agreement entitlements to return in the response.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetAgreementEntitlementsOutput {
  /**
   * <p>A list of agreement entitlements which are part of the latest agreement.</p>
   * @public
   */
  agreementEntitlements?: AgreementEntitlement[] | undefined;

  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetAgreementPaymentRequestInput {
  /**
   * <p>The identifier of the payment request.</p>
   * @public
   */
  paymentRequestId: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with the payment request.</p>
   * @public
   */
  agreementId: string | undefined;
}

/**
 * @public
 */
export interface GetAgreementPaymentRequestOutput {
  /**
   * <p>The unique identifier of the payment request.</p>
   * @public
   */
  paymentRequestId?: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with this payment request. Use <code>DescribeAgreement</code> to retrieve full agreement details.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The current status of the payment request. Possible values include:</p> <ul> <li> <p> <code>VALIDATING</code> – The payment request is being validated against agreement terms.</p> </li> <li> <p> <code>VALIDATION_FAILED</code> – The payment request failed validation.</p> </li> <li> <p> <code>PENDING_APPROVAL</code> – The payment request is awaiting buyer action.</p> </li> <li> <p> <code>APPROVED</code> – The buyer has approved the payment request.</p> </li> <li> <p> <code>REJECTED</code> – The buyer has rejected the payment request.</p> </li> <li> <p> <code>CANCELLED</code> – The seller has cancelled the payment request.</p> </li> </ul>
   * @public
   */
  status?: PaymentRequestStatus | undefined;

  /**
   * <p>An optional message providing additional context about the payment request status, such as a rejection reason or validation failure details.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The descriptive name of the payment request.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The detailed description of the payment request, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The description included on the invoice for the payment request.</p>
   * @public
   */
  invoiceDescription?: string | undefined;

  /**
   * <p>The unique identifier of the charge created after the payment request is approved. This field is only present for approved payment requests and follows the pattern <code>ch-[a-zA-Z0-9]+</code>.</p>
   * @public
   */
  chargeId?: string | undefined;

  /**
   * <p>The amount charged or to be charged to the buyer.</p>
   * @public
   */
  chargeAmount?: string | undefined;

  /**
   * <p>The currency code for the charge amount.</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>The unique identifier of the invoice generated for the payment request.</p>
   * @public
   */
  invoiceId?: string | undefined;

  /**
   * <p>The date and time when the payment request was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time when the payment request was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetAgreementRequestInput {
  /**
   * <p>The unique identifier of the agreement request.</p>
   * @public
   */
  agreementRequestId: string | undefined;
}

/**
 * @public
 */
export interface GetAgreementRequestOutput {
  /**
   * <p>The unique identifier of the agreement request.</p>
   * @public
   */
  agreementRequestId?: string | undefined;

  /**
   * <p>The type of agreement (for example, <code>PurchaseAgreement</code>).</p>
   * @public
   */
  agreementType?: string | undefined;

  /**
   * <p>The current status of the agreement request. Possible values include:</p> <ul> <li> <p> <code>DRAFT</code> – The agreement request has been created but not yet submitted for approval.</p> </li> <li> <p> <code>PENDING_APPROVAL</code> – The agreement request is waiting for one or more approvers to decide.</p> </li> <li> <p> <code>APPROVED</code> – All required approvals have been granted, but the agreement request wasn't accepted automatically. Call <code>AcceptAgreementRequest</code> to accept it. If the call fails, its error explains why.</p> </li> <li> <p> <code>ACCEPTED</code> – The agreement request has been accepted and the resulting agreement has been created.</p> </li> <li> <p> <code>REJECTED</code> – At least one approver rejected the agreement request. It won't proceed.</p> </li> <li> <p> <code>CANCELLED</code> – The agreement request was cancelled before completion, by the acceptor or because the acceptor's account left its AWS organization.</p> </li> </ul>
   * @public
   */
  status?: AgreementRequestStatus | undefined;

  /**
   * <p>Indicates whether the agreement request requires approval before it can be accepted. Values are <code>REQUIRED</code> and <code>NOT_REQUIRED</code>.</p>
   * @public
   */
  approvalRequirement?: ApprovalRequirement | undefined;

  /**
   * <p>The unique identifier of the agreement that the agreement request is for.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The purpose and desired outcome of the agreement request.</p> <ul> <li> <p> <code>NEW</code> – Creates a new agreement for terms in the request.</p> </li> <li> <p> <code>AMEND</code> – Modifies an existing agreement with terms that are accepted in the request.</p> </li> <li> <p> <code>REPLACE</code> – Creates a new agreement with accepted terms and replaces the existing agreement.</p> </li> </ul>
   * @public
   */
  intent?: Intent | undefined;

  /**
   * <p>The date and time when the agreement request was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Provides details of the charges associated with the agreement request. This is only applicable when a request is created for <code>PurchaseAgreement</code>.</p>
   * @public
   */
  chargeSummary?: ChargeSummary | undefined;

  /**
   * <p>The details of the party proposing the agreement terms. This is commonly the seller for <code>PurchaseAgreement</code>.</p>
   * @public
   */
  proposer?: Proposer | undefined;

  /**
   * <p>A summary of the proposal received from the proposer.</p>
   * @public
   */
  proposalSummary?: ProposalSummary | undefined;
}

/**
 * @public
 */
export interface GetAgreementRequestApprovalPlansInput {
  /**
   * <p>The unique identifier of the agreement request to retrieve the approval plans for.</p>
   * @public
   */
  agreementRequestId: string | undefined;

  /**
   * <p>The maximum number of approval plans to return in a single response (1-50). Default is 10.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetAgreementRequestApprovalPlansOutput {
  /**
   * <p>An array of <code>AgreementApprovalPlan</code> objects, one for each approval plan that applies to the agreement request.</p>
   * @public
   */
  items: AgreementApprovalPlan[] | undefined;

  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetAgreementRequestTermsInput {
  /**
   * <p>The unique identifier of the agreement request.</p>
   * @public
   */
  agreementRequestId: string | undefined;

  /**
   * <p>The maximum number of terms to return in the response.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetAgreementRequestTermsOutput {
  /**
   * <p>The terms proposed for the agreement request. The terms are fixed when the agreement request is created.</p>
   * @public
   */
  terms: AgreementRequestTerm[] | undefined;

  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetAgreementTermsInput {
  /**
   * <p>The unique identifier of the agreement.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>The maximum number of agreements to return in the response.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetAgreementTermsOutput {
  /**
   * <p>A subset of terms proposed by the proposer that have been accepted by the acceptor as part of the agreement creation.</p>
   * @public
   */
  acceptedTerms?: AcceptedTerm[] | undefined;

  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetBillingAdjustmentRequestInput {
  /**
   * <p>The unique identifier of the agreement associated with the billing adjustment request.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>The unique identifier of the billing adjustment request.</p>
   * @public
   */
  billingAdjustmentRequestId: string | undefined;
}

/**
 * @public
 */
export interface GetBillingAdjustmentRequestOutput {
  /**
   * <p>The unique identifier of the billing adjustment request.</p>
   * @public
   */
  billingAdjustmentRequestId: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with this billing adjustment request.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>The reason code for the billing adjustment.</p>
   * @public
   */
  adjustmentReasonCode: BillingAdjustmentReasonCode | undefined;

  /**
   * <p>The detailed description of the billing adjustment reason, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The identifier of the original invoice being adjusted.</p>
   * @public
   */
  originalInvoiceId: string | undefined;

  /**
   * <p>The adjustment amount as a string representation of a decimal number.</p>
   * @public
   */
  adjustmentAmount: string | undefined;

  /**
   * <p>The currency code for the adjustment amount (e.g., <code>USD</code>).</p>
   * @public
   */
  currencyCode: string | undefined;

  /**
   * <p>The current status of the billing adjustment request.</p>
   * @public
   */
  status: BillingAdjustmentStatus | undefined;

  /**
   * <p>A message providing additional context about the billing adjustment request status. This field is populated only when the status is <code>VALIDATION_FAILED</code>.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The date and time when the billing adjustment request was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the billing adjustment request was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListAgreementApprovalsInput {
  /**
   * <p>An optional parameter to filter agreement approvals by catalog (for example, <code>AWSMarketplace</code>).</p>
   * @public
   */
  catalog?: string | undefined;

  /**
   * <p>The party type for the agreement approvals. Required parameter. Use <code>REQUESTER</code> to list agreement approvals for agreement requests that you created, or <code>AWS_ORGANIZATION_ADMIN</code> to list agreement approvals as an AWS Organizations administrator.</p>
   * @public
   */
  partyType: AgreementApprovalPartyType | undefined;

  /**
   * <p>An optional parameter to filter agreement approvals for a specific agreement request.</p>
   * @public
   */
  agreementRequestId?: string | undefined;

  /**
   * <p>An optional parameter to filter agreement approvals by type. The only valid value is <code>BUYER_AGREEMENT_APPROVAL</code>.</p>
   * @public
   */
  approvalType?: AgreementApprovalType | undefined;

  /**
   * <p>An optional parameter to filter agreement approvals by status. Valid values include <code>PENDING_APPROVAL</code>, <code>APPROVED</code>, <code>REJECTED</code>, <code>EXPIRED</code>, and <code>CANCELLED</code>. If you don't specify a status, agreement approvals of all statuses are returned.</p>
   * @public
   */
  status?: AgreementApprovalStatus | undefined;

  /**
   * <p>The maximum number of agreement approvals to return in a single response (1-50). Default is 20.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgreementApprovalsOutput {
  /**
   * <p>An array of <code>AgreementApprovalSummary</code> objects containing summary information about each agreement approval.</p>
   * @public
   */
  items: AgreementApprovalSummary[] | undefined;

  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgreementCancellationRequestsInput {
  /**
   * <p>The party type for the cancellation requests. Required parameter. Use <code>Proposer</code> to list cancellation requests where you are the seller, or <code>Acceptor</code> to list cancellation requests where you are the buyer.</p>
   * @public
   */
  partyType: string | undefined;

  /**
   * <p>An optional parameter to filter cancellation requests for a specific agreement.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>An optional parameter to filter cancellation requests by status.</p>
   * @public
   */
  status?: AgreementCancellationRequestStatus | undefined;

  /**
   * <p>An optional parameter to filter cancellation requests by agreement type (e.g., <code>PurchaseAgreement</code>).</p>
   * @public
   */
  agreementType?: string | undefined;

  /**
   * <p>An optional parameter to filter cancellation requests by catalog (e.g., <code>AWSMarketplace</code>).</p>
   * @public
   */
  catalog?: string | undefined;

  /**
   * <p>The maximum number of cancellation requests to return in the response.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgreementCancellationRequestsOutput {
  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An array of <code>AgreementCancellationRequestSummary</code> objects containing summary information about each cancellation request.</p>
   * @public
   */
  items?: AgreementCancellationRequestSummary[] | undefined;
}

/**
 * @public
 */
export interface ListAgreementChargesInput {
  /**
   * <p>The catalog in which the charges were created.</p>
   * @public
   */
  catalog?: string | undefined;

  /**
   * <p>The unique identifier of the agreement.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>Filter to retrieve charges of a specific agreement type (for example, <code>PurchaseAgreement</code>).</p>
   * @public
   */
  agreementType?: string | undefined;

  /**
   * <p>The maximum number of charges to return in the response.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Represents a charge associated with an agreement, including amount, timing, and purchase order details.</p>
 * @public
 */
export interface Charge {
  /**
   * <p>The unique identifier of the charge.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The revision number of the charge.</p>
   * @public
   */
  revision?: number | undefined;

  /**
   * <p>The unique identifier of the agreement that resulted in this charge.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The type of agreement that resulted in this charge (for example, <code>PurchaseAgreement</code>).</p>
   * @public
   */
  agreementType?: string | undefined;

  /**
   * <p>The purchase order reference associated with the charge, if any.</p>
   * @public
   */
  purchaseOrderReference?: string | undefined;

  /**
   * <p>The currency code for the charge amount.</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>The amount of the charge.</p>
   * @public
   */
  amount?: string | undefined;

  /**
   * <p>The date and time when the charge will be incurred. This is available only when the charge date is known.</p>
   * @public
   */
  time?: Date | undefined;
}

/**
 * @public
 */
export interface ListAgreementChargesOutput {
  /**
   * <p>A list of agreement charges.</p>
   * @public
   */
  items?: Charge[] | undefined;

  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgreementInvoiceLineItemsInput {
  /**
   * <p>The unique identifier of the agreement.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>Specifies a grouping strategy for line items. Currently supports <code>INVOICE_ID</code>.</p>
   * @public
   */
  groupBy: LineItemGroupBy | undefined;

  /**
   * <p>An optional filter to retrieve invoice information for a specific invoice.</p>
   * @public
   */
  invoiceId?: string | undefined;

  /**
   * <p>An optional filter for the type of invoice. Valid values are <code>INVOICE</code> and <code>CREDIT_MEMO</code>.</p>
   * @public
   */
  invoiceType?: InvoiceType | undefined;

  /**
   * <p>An optional filter for the billing period associated with the invoice.</p>
   * @public
   */
  invoiceBillingPeriod?: InvoiceBillingPeriod | undefined;

  /**
   * <p>An optional filter for invoices issued before the specified timestamp.</p>
   * @public
   */
  beforeIssuedTime?: Date | undefined;

  /**
   * <p>An optional filter for invoices issued after the specified timestamp.</p>
   * @public
   */
  afterIssuedTime?: Date | undefined;

  /**
   * <p>The maximum number of results to return in the response.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgreementInvoiceLineItemsOutput {
  /**
   * <p>A list of grouped billing data objects.</p>
   * @public
   */
  agreementInvoiceLineItemGroupSummaries?: AgreementInvoiceLineItemGroupSummary[] | undefined;

  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgreementPaymentRequestsInput {
  /**
   * <p>The party type for the payment requests. Required parameter. Use <code>Proposer</code> to list payment requests where you are the seller, or <code>Acceptor</code> to list payment requests where you are the buyer.</p>
   * @public
   */
  partyType: string | undefined;

  /**
   * <p>An optional parameter to list payment requests by agreement type (e.g., <code>PurchaseAgreement</code>).</p>
   * @public
   */
  agreementType?: string | undefined;

  /**
   * <p>An optional parameter to list payment requests by catalog (e.g., <code>AWSMarketplace</code>).</p>
   * @public
   */
  catalog?: string | undefined;

  /**
   * <p>An optional parameter to list payment requests for a specific agreement.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>An optional parameter to list payment requests by status. Valid values include <code>VALIDATING</code>, <code>VALIDATION_FAILED</code>, <code>PENDING_APPROVAL</code>, <code>APPROVED</code>, <code>REJECTED</code>, and <code>CANCELLED</code>.</p>
   * @public
   */
  status?: PaymentRequestStatus | undefined;

  /**
   * <p>The maximum number of payment requests to return in a single response (1-50). Default is 50.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary view of a payment request.</p>
 * @public
 */
export interface PaymentRequestSummary {
  /**
   * <p>The unique identifier of the payment request.</p>
   * @public
   */
  paymentRequestId?: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with this payment request.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The current status of the payment request. Possible values include <code>VALIDATING</code>, <code>VALIDATION_FAILED</code>, <code>PENDING_APPROVAL</code>, <code>APPROVED</code>, <code>REJECTED</code>, and <code>CANCELLED</code>.</p>
   * @public
   */
  status?: PaymentRequestStatus | undefined;

  /**
   * <p>The descriptive name of the payment request.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The unique identifier of the charge created after the payment request is approved. This field is only present for approved payment requests.</p>
   * @public
   */
  chargeId?: string | undefined;

  /**
   * <p>The amount charged or to be charged to the buyer.</p>
   * @public
   */
  chargeAmount?: string | undefined;

  /**
   * <p>The currency code for the charge amount.</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>The unique identifier of the invoice generated for the payment request.</p>
   * @public
   */
  invoiceId?: string | undefined;

  /**
   * <p>The date and time when the payment request was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time when the payment request was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListAgreementPaymentRequestsOutput {
  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An array of <code>PaymentRequestSummary</code> objects containing summary information about each payment request.</p>
   * @public
   */
  items: PaymentRequestSummary[] | undefined;
}

/**
 * @public
 */
export interface ListAgreementRequestsInput {
  /**
   * <p>An optional parameter to list agreement requests by catalog (for example, <code>AWSMarketplace</code>).</p>
   * @public
   */
  catalog?: string | undefined;

  /**
   * <p>An optional parameter to list agreement requests by status. Valid values include <code>DRAFT</code>, <code>PENDING_APPROVAL</code>, <code>APPROVED</code>, <code>ACCEPTED</code>, <code>REJECTED</code>, and <code>CANCELLED</code>. If you don't specify a status, agreement requests of all statuses are returned.</p>
   * @public
   */
  status?: AgreementRequestStatus | undefined;

  /**
   * <p>An optional parameter to list agreement requests for a specific resource, such as a product.</p>
   * @public
   */
  resourceId?: string | undefined;

  /**
   * <p>The maximum number of agreement requests to return in a single response (1-50). Default is 20.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgreementRequestsOutput {
  /**
   * <p>An array of <code>AgreementRequestSummary</code> objects containing summary information about each agreement request.</p>
   * @public
   */
  items?: AgreementRequestSummary[] | undefined;

  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListBillingAdjustmentRequestsInput {
  /**
   * <p>The unique identifier of the agreement to list billing adjustment requests for.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>An optional filter to return billing adjustment requests with the specified status.</p>
   * @public
   */
  status?: BillingAdjustmentStatus | undefined;

  /**
   * <p>An optional filter to return billing adjustment requests created after the specified timestamp.</p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p>An optional filter to return billing adjustment requests created before the specified timestamp.</p>
   * @public
   */
  createdBefore?: Date | undefined;

  /**
   * <p>The maximum number of billing adjustment requests to return in the response.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>An optional filter to return billing adjustment requests by catalog (e.g., <code>AWSMarketplace</code>).</p>
   * @public
   */
  catalog?: string | undefined;

  /**
   * <p>An optional filter to return billing adjustment requests by agreement type (e.g., <code>PurchaseAgreement</code>).</p>
   * @public
   */
  agreementType?: string | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary view of a billing adjustment request.</p>
 * @public
 */
export interface BillingAdjustmentSummary {
  /**
   * <p>The unique identifier of the billing adjustment request.</p>
   * @public
   */
  billingAdjustmentRequestId: string | undefined;

  /**
   * <p>The identifier of the original invoice being adjusted.</p>
   * @public
   */
  originalInvoiceId: string | undefined;

  /**
   * <p>The adjustment amount as a string representation of a decimal number.</p>
   * @public
   */
  adjustmentAmount: string | undefined;

  /**
   * <p>The currency code for the adjustment amount.</p>
   * @public
   */
  currencyCode: string | undefined;

  /**
   * <p>The current status of the billing adjustment request.</p>
   * @public
   */
  status: BillingAdjustmentStatus | undefined;

  /**
   * <p>The unique identifier of the agreement associated with this billing adjustment request.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>The date and time when the billing adjustment request was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the billing adjustment request was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The type of agreement.</p>
   * @public
   */
  agreementType: string | undefined;

  /**
   * <p>The catalog in which the agreement was created.</p>
   * @public
   */
  catalog: string | undefined;
}

/**
 * @public
 */
export interface ListBillingAdjustmentRequestsOutput {
  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An array of <code>BillingAdjustmentSummary</code> objects containing summary information about each billing adjustment request.</p>
   * @public
   */
  items: BillingAdjustmentSummary[] | undefined;
}

/**
 * <p>The rejection decision for an agreement approval.</p>
 * @public
 */
export interface BuyerAgreementApprovalRejectionInput {
  /**
   * <p>The unique identifier of the agreement approval to reject.</p>
   * @public
   */
  agreementApprovalId: string | undefined;

  /**
   * <p>The reason for the rejection.</p>
   * @public
   */
  note: string | undefined;

  /**
   * <p>The <code>approverOutcomeId</code> of the approver to decide on behalf of. You must be the management account or a delegated administrator of your AWS organization to set this field. Use <code>GetAgreementApproval</code> to retrieve the <code>approverOutcomeId</code> of each approver.</p>
   * @public
   */
  approverOutcomeIdToOverride?: string | undefined;
}

/**
 * @public
 */
export interface RejectAgreementApprovalInput {
  /**
   * <p>The rejection decision for an agreement approval that the buyer's organization requires.</p>
   * @public
   */
  buyerAgreementApprovalRejectionInput?: BuyerAgreementApprovalRejectionInput | undefined;
}

/**
 * @public
 */
export interface RejectAgreementApprovalOutput {}

/**
 * @public
 */
export interface RejectAgreementCancellationRequestInput {
  /**
   * <p>The unique identifier of the agreement associated with the cancellation request.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>The unique identifier of the cancellation request to reject.</p>
   * @public
   */
  agreementCancellationRequestId: string | undefined;

  /**
   * <p>The reason for rejecting the cancellation request (1-2000 characters). This message is visible to the seller.</p>
   * @public
   */
  rejectionReason: string | undefined;
}

/**
 * @public
 */
export interface RejectAgreementCancellationRequestOutput {
  /**
   * <p>The unique identifier of the agreement associated with this cancellation request.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The unique identifier of the rejected cancellation request.</p>
   * @public
   */
  agreementCancellationRequestId?: string | undefined;

  /**
   * <p>The updated status of the cancellation request, which is <code>REJECTED</code>.</p>
   * @public
   */
  status?: AgreementCancellationRequestStatus | undefined;

  /**
   * <p>The rejection reason provided by the buyer.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The original reason code provided when the cancellation request was created.</p>
   * @public
   */
  reasonCode?: AgreementCancellationRequestReasonCode | undefined;

  /**
   * <p>The detailed description of the cancellation reason, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The date and time when the cancellation request was originally created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time when the cancellation request was rejected.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface RejectAgreementPaymentRequestInput {
  /**
   * <p>The unique identifier of the payment request to reject.</p>
   * @public
   */
  paymentRequestId: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with the payment request.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>An optional reason for rejecting the payment request (1-250 characters). This message is visible to the seller.</p>
   * @public
   */
  rejectionReason?: string | undefined;
}

/**
 * @public
 */
export interface RejectAgreementPaymentRequestOutput {
  /**
   * <p>The unique identifier of the rejected payment request.</p>
   * @public
   */
  paymentRequestId?: string | undefined;

  /**
   * <p>The unique identifier of the agreement associated with this payment request.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The updated status of the payment request, which is <code>REJECTED</code>.</p>
   * @public
   */
  status?: PaymentRequestStatus | undefined;

  /**
   * <p>The rejection reason provided by the buyer, if any.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>The descriptive name of the payment request.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The detailed description of the payment request, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The amount that was requested to be charged.</p>
   * @public
   */
  chargeAmount?: string | undefined;

  /**
   * <p>The currency code for the charge amount.</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>The date and time when the payment request was originally created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time when the payment request was rejected.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>The filter name and value pair that is used to return a more specific list of results. Filters can be used to match a set of resources by various criteria, such as <code>offerId</code> or <code>productId</code>.</p>
 * @public
 */
export interface Filter {
  /**
   * <p>The name of the filter.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The filter value.</p>
   * @public
   */
  values?: string[] | undefined;
}

/**
 * <p>An object that contains the <code>SortBy</code> and <code>SortOrder</code> attributes.</p>
 * @public
 */
export interface Sort {
  /**
   * <p>The attribute on which the data is grouped, which can be <code>EndTime</code>, <code>StartTime</code>, or <code>LastUpdateTime</code>. <code>StartTime</code> and <code>LastUpdateTime</code> are supported only when <code>PartyType</code> is <code>Proposer</code>. The default value is <code>EndTime</code>.</p>
   * @public
   */
  sortBy?: string | undefined;

  /**
   * <p>The sorting order, which can be <code>ASCENDING</code> or <code>DESCENDING</code>. The default value is <code>ASCENDING</code>.</p>
   * @public
   */
  sortOrder?: SortOrder | undefined;
}

/**
 * @public
 */
export interface SearchAgreementsInput {
  /**
   * <p>The catalog in which the agreement was created.</p>
   * @public
   */
  catalog?: string | undefined;

  /**
   * <p>The filter name and value pair used to return a specific list of results.</p> <p>The following filters are supported:</p> <ul> <li> <p> <code>ResourceIdentifier</code> – The unique identifier of the resource. This filter is supported for a <code>PurchaseAgreement</code>, not for a <code>PrincipalPurchaseAgreement</code>.</p> </li> <li> <p> <code>ResourceType</code> – Type of the resource, which is the product (<code>AmiProduct</code>, <code>ContainerProduct</code>, <code>SaaSProduct</code>, <code>ProfessionalServicesProduct</code>, or <code>MachineLearningProduct</code>). This filter is supported for a <code>PurchaseAgreement</code>, not for a <code>PrincipalPurchaseAgreement</code>.</p> </li> <li> <p> <code>PartyType</code> – The party type of the caller. Use <code>Proposer</code> or <code>Acceptor</code>.</p> </li> <li> <p> <code>AcceptorAccountId</code> – The AWS account ID of the party accepting the agreement terms.</p> </li> <li> <p> <code>OfferId</code> – The unique identifier of the offer in which the terms are registered in the agreement token.</p> </li> <li> <p> <code>Status</code> – The current status of the agreement. Values include <code>ACTIVE</code>, <code>CANCELLED</code>, <code>EXPIRED</code>, <code>RENEWED</code>, <code>REPLACED</code>, and <code>TERMINATED</code>.</p> </li> <li> <p> <code>BeforeEndTime</code> – A date used to filter agreements with a date before the <code>endTime</code> of an agreement.</p> </li> <li> <p> <code>AfterEndTime</code> – A date used to filter agreements with a date after the <code>endTime</code> of an agreement.</p> </li> <li> <p> <code>BeforeStartTime</code> – A date used to filter agreements with a date before the <code>startTime</code> of an agreement.</p> </li> <li> <p> <code>AfterStartTime</code> – A date used to filter agreements with a date after the <code>startTime</code> of an agreement.</p> </li> <li> <p> <code>BeforeLastUpdateTime</code> – A date used to filter agreements with a date before the <code>lastUpdateTime</code> of an agreement.</p> </li> <li> <p> <code>AfterLastUpdateTime</code> – A date used to filter agreements with a date after the <code>lastUpdateTime</code> of an agreement.</p> </li> <li> <p> <code>AgreementType</code> – The type of agreement. Supported values include <code>PurchaseAgreement</code> and <code>PrincipalPurchaseAgreement</code>.</p> </li> <li> <p> <code>OfferSetId</code> – A unique identifier for the offer set containing this offer. All agreements created from offers in this set include this identifier as context.</p> </li> <li> <p> <code>EndTimeBehaviorType</code> – What happens to the agreement when it reaches its end date. Values include <code>RENEW</code>, <code>REPLACE</code>, and <code>EXPIRE</code>.</p> </li> <li> <p> <code>EndTimeBehaviorReasonCode</code> – The reason why the agreement doesn't renew at its end date. Values include <code>PROPOSER_RENEW_OPTED_OUT</code>, <code>ACCEPTOR_RENEW_OPTED_OUT</code>, <code>NO_RENEWAL_TERM</code>, and <code>RENEWAL_LIMIT_EXHAUSTED</code>.</p> </li> <li> <p> <code>InitialAgreementId</code> – The unique identifier of the very first agreement in a chain of related agreements. Use this filter to return every agreement in the same chain.</p> </li> <li> <p> <code>LicenseArn</code> – The Amazon Resource Name (ARN) of the AWS License Manager license associated with an entitlement granted by the agreement.</p> </li> <li> <p> <code>IncludesContactOfType</code> – The type of contact information on file for the agreement. Supported value includes <code>ACCEPTOR</code>.</p> </li> </ul> <p>The <code>PartyType</code> filter is required. If you omit <code>AgreementType</code>, the search returns <code>PurchaseAgreement</code> agreements.</p> <p>When the <code>PartyType</code> is <code>Proposer</code>, you can use any combination of the preceding filters that the requested agreement type supports.</p> <p>The following filter combinations are supported when the <code>PartyType</code> is <code>Acceptor</code> and the <code>AgreementType</code> is <code>PurchaseAgreement</code>:</p> <ul> <li> <p> <code>AgreementType</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>Status</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>EndTime</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>Status</code> + <code>EndTime</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>ResourceIdentifier</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>ResourceIdentifier</code> + <code>EndTime</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>ResourceIdentifier</code> + <code>Status</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>ResourceIdentifier</code> + <code>Status</code> + <code>EndTime</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>ResourceType</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>ResourceType</code> + <code>EndTime</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>OfferId</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>OfferId</code> + <code>EndTime</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>OfferId</code> + <code>Status</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>OfferId</code> + <code>Status</code> + <code>EndTime</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>OfferSetId</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>OfferSetId</code> + <code>EndTime</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>OfferSetId</code> + <code>Status</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>OfferSetId</code> + <code>Status</code> + <code>EndTime</code> </p> </li> </ul> <p>The following filter combinations are supported when the <code>PartyType</code> is <code>Acceptor</code> and the <code>AgreementType</code> is <code>PrincipalPurchaseAgreement</code>:</p> <ul> <li> <p> <code>AgreementType</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>Status</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>EndTime</code> </p> </li> <li> <p> <code>AgreementType</code> + <code>Status</code> + <code>EndTime</code> </p> </li> </ul> <note> <p>To filter by <code>EndTime</code>, you can use <code>BeforeEndTime</code>, <code>AfterEndTime</code>, or both.</p> </note>
   * @public
   */
  filters?: Filter[] | undefined;

  /**
   * <p>An object that contains the <code>SortBy</code> and <code>SortOrder</code> attributes. For <code>SearchAgreements</code>, <code>SortBy</code> supports <code>EndTime</code> for both party types, and <code>StartTime</code> and <code>LastUpdateTime</code> only when <code>PartyType</code> is <code>Proposer</code>. The default <code>SortBy</code> value is <code>EndTime</code>.</p>
   * @public
   */
  sort?: Sort | undefined;

  /**
   * <p>The maximum number of agreements to return in the response.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>A token to specify where to start pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface SearchAgreementsOutput {
  /**
   * <p>A summary of the agreement, including top-level attributes (for example, the agreement ID, proposer, and acceptor).</p>
   * @public
   */
  agreementViewSummaries?: AgreementViewSummary[] | undefined;

  /**
   * <p>The token used for pagination. The field is <code>null</code> if there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface SendAgreementCancellationRequestInput {
  /**
   * <p>The unique identifier of the agreement for which the cancellation request is being submitted.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>The reason code for the cancellation request.</p>
   * @public
   */
  reasonCode: AgreementCancellationRequestReasonCode | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>An optional detailed description of the cancellation reason (1-2000 characters).</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface SendAgreementCancellationRequestOutput {
  /**
   * <p>The unique identifier of the agreement.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The unique identifier for the created cancellation request.</p>
   * @public
   */
  agreementCancellationRequestId?: string | undefined;

  /**
   * <p>The current status of the cancellation request. The initial status is <code>PENDING_APPROVAL</code>.</p>
   * @public
   */
  status?: AgreementCancellationRequestStatus | undefined;

  /**
   * <p>The reason code provided for the cancellation.</p>
   * @public
   */
  reasonCode?: AgreementCancellationRequestReasonCode | undefined;

  /**
   * <p>The detailed description of the cancellation reason, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The time when the cancellation request was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The time when the cancellation request was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface SendAgreementPaymentRequestInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The unique identifier of the agreement for which the payment request is being submitted. Use <code>GetAgreementTerms</code> to retrieve agreement term details.</p>
   * @public
   */
  agreementId: string | undefined;

  /**
   * <p>The unique identifier of the <code>VariablePaymentTerm</code> for the agreement that the payment request is being sent for.</p>
   * @public
   */
  termId: string | undefined;

  /**
   * <p>A descriptive name for the payment request (5-64 characters).</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The amount requested to be charged to the buyer, positive decimal value in the currency of the accepted term.</p> <note> <p>A <code>ValidationException</code> is returned if the <code>chargeAmount</code> exceeds the available balance, if the agreement doesn't have an active <code>VariablePaymentTerm</code>, or if the <code>termId</code> is invalid.</p> </note>
   * @public
   */
  chargeAmount: string | undefined;

  /**
   * <p>An optional detailed description of the payment request (1-2000 characters).</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>An optional description to include on the invoice generated for the payment request.</p>
   * @public
   */
  invoiceDescription?: string | undefined;
}

/**
 * @public
 */
export interface SendAgreementPaymentRequestOutput {
  /**
   * <p>The unique identifier for the sent payment request.</p>
   * @public
   */
  paymentRequestId?: string | undefined;

  /**
   * <p>The agreement identifier for this payment request.</p>
   * @public
   */
  agreementId?: string | undefined;

  /**
   * <p>The current status of the payment request. The initial status is <code>PENDING_APPROVAL</code>.</p>
   * @public
   */
  status?: PaymentRequestStatus | undefined;

  /**
   * <p>The descriptive name of the payment request.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The detailed description of the payment request, if provided.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The description included on the invoice for the payment request.</p>
   * @public
   */
  invoiceDescription?: string | undefined;

  /**
   * <p>The amount being charged to the buyer.</p>
   * @public
   */
  chargeAmount?: string | undefined;

  /**
   * <p>The currency code for the charge amount (e.g., <code>USD</code>).</p>
   * @public
   */
  currencyCode?: string | undefined;

  /**
   * <p>The time when the payment request was created.</p>
   * @public
   */
  createdAt?: Date | undefined;
}

/**
 * @public
 */
export interface StartAgreementApprovalsInput {
  /**
   * <p>The unique identifier of the agreement request to start approvals for.</p>
   * @public
   */
  agreementRequestId: string | undefined;

  /**
   * <p>The approval plans to start agreement approvals for.</p>
   * @public
   */
  planInputs: AgreementApprovalPlanInput[] | undefined;

  /**
   * <p>An optional list of purchase order references to associate with charges on the agreement request.</p>
   * @public
   */
  purchaseOrders?: AgreementApprovalPurchaseOrder[] | undefined;
}

/**
 * @public
 */
export interface StartAgreementApprovalsOutput {
  /**
   * <p>An array of <code>AgreementApprovalSummary</code> objects, one for each agreement approval that was started.</p>
   * @public
   */
  approvalSummaries: AgreementApprovalSummary[] | undefined;
}

/**
 * @public
 */
export interface UpdatePurchaseOrdersInput {
  /**
   * <p>Contains information about purchase order associations.</p>
   * @public
   */
  purchaseOrders: PurchaseOrder[] | undefined;
}

/**
 * @public
 */
export interface UpdatePurchaseOrdersOutput {}
