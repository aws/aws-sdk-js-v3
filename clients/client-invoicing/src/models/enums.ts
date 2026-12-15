// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  ACCOUNT_MEMBERSHIP_ERROR: "accountMembershipError",
  CANNOT_PARSE: "cannotParse",
  DUPLICATE_INVOICE_UNIT: "duplicateInvoiceUnit",
  EXPIRED_NEXT_TOKEN: "expiredNextToken",
  FIELD_VALIDATION_FAILED: "fieldValidationFailed",
  INVALID_INPUT: "invalidInput",
  INVALID_NEXT_TOKEN: "invalidNextToken",
  MAX_ACCOUNTS_EXCEEDED: "maxAccountsExceeded",
  MAX_INVOICE_UNITS_EXCEEDED: "maxInvoiceUnitsExceeded",
  MUTUAL_EXCLUSION_ERROR: "mutualExclusionError",
  NON_MEMBERS_PRESENT: "nonMemberPresent",
  OTHER: "other",
  TAX_SETTINGS_ERROR: "taxSettingsError",
  UNKNOWN_OPERATION: "unknownOperation",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const BillingEntity = {
  AWS: "AWS",
  AWS_MARKETPLACE: "AWS_MARKETPLACE",
} as const;
/**
 * @public
 */
export type BillingEntity = (typeof BillingEntity)[keyof typeof BillingEntity];

/**
 * @public
 * @enum
 */
export const BillType = {
  ANNIVERSARY: "ANNIVERSARY",
  PURCHASE: "PURCHASE",
  REFUND: "REFUND",
} as const;
/**
 * @public
 */
export type BillType = (typeof BillType)[keyof typeof BillType];

/**
 * @public
 * @enum
 */
export const BuyerDomain = {
  NetworkID: "NetworkID",
} as const;
/**
 * @public
 */
export type BuyerDomain = (typeof BuyerDomain)[keyof typeof BuyerDomain];

/**
 * @public
 * @enum
 */
export const ConnectionTestingMethod = {
  PROD_ENV_DOLLAR_TEST: "PROD_ENV_DOLLAR_TEST",
  TEST_ENV_REPLAY_TEST: "TEST_ENV_REPLAY_TEST",
} as const;
/**
 * @public
 */
export type ConnectionTestingMethod = (typeof ConnectionTestingMethod)[keyof typeof ConnectionTestingMethod];

/**
 * @public
 * @enum
 */
export const EinvoiceDeliveryAttachmentType = {
  INVOICE_PDF: "INVOICE_PDF",
  RFP_PDF: "RFP_PDF",
} as const;
/**
 * @public
 */
export type EinvoiceDeliveryAttachmentType =
  (typeof EinvoiceDeliveryAttachmentType)[keyof typeof EinvoiceDeliveryAttachmentType];

/**
 * @public
 * @enum
 */
export const EinvoiceDeliveryDocumentType = {
  AWS_CLOUD_CREDIT_MEMO: "AWS_CLOUD_CREDIT_MEMO",
  AWS_CLOUD_INVOICE: "AWS_CLOUD_INVOICE",
  AWS_MARKETPLACE_CREDIT_MEMO: "AWS_MARKETPLACE_CREDIT_MEMO",
  AWS_MARKETPLACE_INVOICE: "AWS_MARKETPLACE_INVOICE",
  AWS_REQUEST_FOR_PAYMENT: "AWS_REQUEST_FOR_PAYMENT",
} as const;
/**
 * @public
 */
export type EinvoiceDeliveryDocumentType =
  (typeof EinvoiceDeliveryDocumentType)[keyof typeof EinvoiceDeliveryDocumentType];

/**
 * @public
 * @enum
 */
export const Protocol = {
  /**
   * <p>The cXML protocol. Use this protocol for every procurement portal other than Zip.</p>
   */
  CXML: "CXML",
  /**
   * <p>The Universal Business Language (UBL) protocol. Use this protocol only for Zip.</p>
   */
  UBL: "UBL",
} as const;
/**
 * @public
 */
export type Protocol = (typeof Protocol)[keyof typeof Protocol];

/**
 * @public
 * @enum
 */
export const PurchaseOrderDataSourceType = {
  ASSOCIATED_PURCHASE_ORDER_REQUIRED: "ASSOCIATED_PURCHASE_ORDER_REQUIRED",
  PURCHASE_ORDER_NOT_REQUIRED: "PURCHASE_ORDER_NOT_REQUIRED",
} as const;
/**
 * @public
 */
export type PurchaseOrderDataSourceType =
  (typeof PurchaseOrderDataSourceType)[keyof typeof PurchaseOrderDataSourceType];

/**
 * @public
 * @enum
 */
export const ProcurementPortalName = {
  COUPA: "COUPA",
  CUSTOM: "CUSTOM",
  SAP_BUSINESS_NETWORK: "SAP_BUSINESS_NETWORK",
  ZIP: "ZIP",
} as const;
/**
 * @public
 */
export type ProcurementPortalName = (typeof ProcurementPortalName)[keyof typeof ProcurementPortalName];

/**
 * @public
 * @enum
 */
export const SupplierDomain = {
  NetworkID: "NetworkID",
} as const;
/**
 * @public
 */
export type SupplierDomain = (typeof SupplierDomain)[keyof typeof SupplierDomain];

/**
 * @public
 * @enum
 */
export const DocumentFormat = {
  /**
   * <p>Commerce eXtensible Markup Language (cXML) 1.2.</p>
   */
  CXML_1_2: "CXML_1_2",
  /**
   * <p>OASIS Universal Business Language (UBL) 2.1.</p>
   */
  UBL_2_1: "UBL_2_1",
} as const;
/**
 * @public
 */
export type DocumentFormat = (typeof DocumentFormat)[keyof typeof DocumentFormat];

/**
 * @public
 * @enum
 */
export const EinvoiceDeliveryStatus = {
  DELIVERED: "DELIVERED",
  NOT_DELIVERED: "NOT_DELIVERED",
} as const;
/**
 * @public
 */
export type EinvoiceDeliveryStatus = (typeof EinvoiceDeliveryStatus)[keyof typeof EinvoiceDeliveryStatus];

/**
 * @public
 * @enum
 */
export const SupplementalDocumentType = {
  GOVERNMENT_INVOICE: "GOVERNMENT_INVOICE",
  PAYMENT_RECEIPT: "PAYMENT_RECEIPT",
  SUPPLEMENT: "SUPPLEMENT",
  TAX_E_INVOICE: "TAX_E_INVOICE",
} as const;
/**
 * @public
 */
export type SupplementalDocumentType = (typeof SupplementalDocumentType)[keyof typeof SupplementalDocumentType];

/**
 * @public
 * @enum
 */
export const ProcurementPortalPreferenceStatus = {
  ACTIVE: "ACTIVE",
  PENDING_VERIFICATION: "PENDING_VERIFICATION",
  SUSPENDED: "SUSPENDED",
  TEST_FAILED: "TEST_FAILED",
  TEST_INITIALIZATION_FAILED: "TEST_INITIALIZATION_FAILED",
  TEST_INITIALIZED: "TEST_INITIALIZED",
  VALIDATED: "VALIDATED",
} as const;
/**
 * @public
 */
export type ProcurementPortalPreferenceStatus =
  (typeof ProcurementPortalPreferenceStatus)[keyof typeof ProcurementPortalPreferenceStatus];

/**
 * @public
 * @enum
 */
export const InvoiceFrequency = {
  ONE_TIME: "ONE_TIME",
  RECURRING: "RECURRING",
} as const;
/**
 * @public
 */
export type InvoiceFrequency = (typeof InvoiceFrequency)[keyof typeof InvoiceFrequency];

/**
 * @public
 * @enum
 */
export const InvoiceType = {
  CREDIT_MEMO: "CREDIT_MEMO",
  INVOICE: "INVOICE",
  PAYMENT_RECEIPT: "PAYMENT_RECEIPT",
  SETTLEMENT_STATEMENT: "SETTLEMENT_STATEMENT",
  SETTLEMENT_STATEMENT_CREDIT: "SETTLEMENT_STATEMENT_CREDIT",
} as const;
/**
 * @public
 */
export type InvoiceType = (typeof InvoiceType)[keyof typeof InvoiceType];

/**
 * @public
 * @enum
 */
export const ReceiverRole = {
  BUYER: "BUYER",
  RESELLER: "RESELLER",
  SELLER: "SELLER",
} as const;
/**
 * @public
 */
export type ReceiverRole = (typeof ReceiverRole)[keyof typeof ReceiverRole];

/**
 * @public
 * @enum
 */
export const TaxAuthorityStatus = {
  CANCELLED: "CANCELLED",
  ISSUED: "ISSUED",
} as const;
/**
 * @public
 */
export type TaxAuthorityStatus = (typeof TaxAuthorityStatus)[keyof typeof TaxAuthorityStatus];

/**
 * @public
 * @enum
 */
export const ListInvoiceSummariesResourceType = {
  ACCOUNT_ID: "ACCOUNT_ID",
  INVOICE_ID: "INVOICE_ID",
} as const;
/**
 * @public
 */
export type ListInvoiceSummariesResourceType =
  (typeof ListInvoiceSummariesResourceType)[keyof typeof ListInvoiceSummariesResourceType];

/**
 * @public
 * @enum
 */
export const ProcurementPortalEnv = {
  /**
   * <p>The production environment.</p>
   */
  PROD: "PROD",
  /**
   * <p>The sandbox or test environment.</p>
   */
  TEST: "TEST",
} as const;
/**
 * @public
 */
export type ProcurementPortalEnv = (typeof ProcurementPortalEnv)[keyof typeof ProcurementPortalEnv];
