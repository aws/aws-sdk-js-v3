// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AccountScopeMode = {
  /**
   * Collect from every account in the organization. AccountIds and OrganizationalUnitIds must be
   * absent or empty.
   */
  ALL_ACCOUNTS: "ALL_ACCOUNTS",
  /**
   * Collect from every account except the listed accounts and organizational units.
   */
  EXCLUDE: "EXCLUDE",
  /**
   * Collect only from the listed accounts and organizational units.
   */
  INCLUDE: "INCLUDE",
} as const;
/**
 * @public
 */
export type AccountScopeMode = (typeof AccountScopeMode)[keyof typeof AccountScopeMode];

/**
 * @public
 * @enum
 */
export const AcmCertificateArnMatch = {
  /**
   * Every certificate the ACM certificate has held, including the current one and ones a renewal or reimport
   * replaced.
   */
  ANY: "ANY",
  /**
   * The certificate the ACM certificate holds now.
   */
  CURRENT: "CURRENT",
} as const;
/**
 * @public
 */
export type AcmCertificateArnMatch = (typeof AcmCertificateArnMatch)[keyof typeof AcmCertificateArnMatch];

/**
 * @public
 * @enum
 */
export const AcmCertificateExport = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type AcmCertificateExport = (typeof AcmCertificateExport)[keyof typeof AcmCertificateExport];

/**
 * @public
 * @enum
 */
export const AcmCertificateKeyPairOrigin = {
  ACME: "ACME",
  AWS_MANAGED: "AWS_MANAGED",
  CUSTOMER_PROVIDED: "CUSTOMER_PROVIDED",
} as const;
/**
 * @public
 */
export type AcmCertificateKeyPairOrigin =
  (typeof AcmCertificateKeyPairOrigin)[keyof typeof AcmCertificateKeyPairOrigin];

/**
 * @public
 * @enum
 */
export const AcmCertificateManagedBy = {
  CLOUDFRONT: "CLOUDFRONT",
} as const;
/**
 * @public
 */
export type AcmCertificateManagedBy = (typeof AcmCertificateManagedBy)[keyof typeof AcmCertificateManagedBy];

/**
 * @public
 * @enum
 */
export const CertificateKeyPairOrigin = {
  ACME: "ACME",
  AWS_MANAGED: "AWS_MANAGED",
  CUSTOMER_PROVIDED: "CUSTOMER_PROVIDED",
} as const;
/**
 * @public
 */
export type CertificateKeyPairOrigin = (typeof CertificateKeyPairOrigin)[keyof typeof CertificateKeyPairOrigin];

/**
 * @public
 * @enum
 */
export const CertificateUsage = {
  CLIENT_AND_SERVER_AUTH: "CLIENT_AND_SERVER_AUTH",
  CLIENT_AUTH_ONLY: "CLIENT_AUTH_ONLY",
} as const;
/**
 * @public
 */
export type CertificateUsage = (typeof CertificateUsage)[keyof typeof CertificateUsage];

/**
 * @public
 * @enum
 */
export const CertificateExport = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type CertificateExport = (typeof CertificateExport)[keyof typeof CertificateExport];

/**
 * @public
 * @enum
 */
export const CertificateManagedBy = {
  CLOUDFRONT: "CLOUDFRONT",
} as const;
/**
 * @public
 */
export type CertificateManagedBy = (typeof CertificateManagedBy)[keyof typeof CertificateManagedBy];

/**
 * @public
 * @enum
 */
export const RenewalEligibility = {
  ELIGIBLE: "ELIGIBLE",
  INELIGIBLE: "INELIGIBLE",
} as const;
/**
 * @public
 */
export type RenewalEligibility = (typeof RenewalEligibility)[keyof typeof RenewalEligibility];

/**
 * @public
 * @enum
 */
export const RenewalStatus = {
  FAILED: "FAILED",
  PENDING_AUTO_RENEWAL: "PENDING_AUTO_RENEWAL",
  PENDING_VALIDATION: "PENDING_VALIDATION",
  SUCCESS: "SUCCESS",
} as const;
/**
 * @public
 */
export type RenewalStatus = (typeof RenewalStatus)[keyof typeof RenewalStatus];

/**
 * @public
 * @enum
 */
export const RootHierarchyType = {
  N2_AMAZON_MANAGED: "N2_AMAZON_MANAGED",
  N2_SFG2_AMAZON_MANAGED: "N2_SFG2_AMAZON_MANAGED",
} as const;
/**
 * @public
 */
export type RootHierarchyType = (typeof RootHierarchyType)[keyof typeof RootHierarchyType];

/**
 * @public
 * @enum
 */
export const CertificateStatus = {
  EXPIRED: "EXPIRED",
  FAILED: "FAILED",
  INACTIVE: "INACTIVE",
  ISSUED: "ISSUED",
  PENDING_VALIDATION: "PENDING_VALIDATION",
  REVOKED: "REVOKED",
  VALIDATION_TIMED_OUT: "VALIDATION_TIMED_OUT",
} as const;
/**
 * @public
 */
export type CertificateStatus = (typeof CertificateStatus)[keyof typeof CertificateStatus];

/**
 * @public
 * @enum
 */
export const CertificateType = {
  AMAZON_ISSUED: "AMAZON_ISSUED",
  IMPORTED: "IMPORTED",
  PRIVATE: "PRIVATE",
} as const;
/**
 * @public
 */
export type CertificateType = (typeof CertificateType)[keyof typeof CertificateType];

/**
 * @public
 * @enum
 */
export const ValidationMethod = {
  DNS: "DNS",
  EMAIL: "EMAIL",
  HTTP: "HTTP",
} as const;
/**
 * @public
 */
export type ValidationMethod = (typeof ValidationMethod)[keyof typeof ValidationMethod];

/**
 * @public
 * @enum
 */
export const AcmValidationMethod = {
  DNS: "DNS",
  EMAIL: "EMAIL",
  HTTP: "HTTP",
} as const;
/**
 * @public
 */
export type AcmValidationMethod = (typeof AcmValidationMethod)[keyof typeof AcmValidationMethod];

/**
 * @public
 * @enum
 */
export const AcmCertificateStatus = {
  EXPIRED: "EXPIRED",
  FAILED: "FAILED",
  INACTIVE: "INACTIVE",
  ISSUED: "ISSUED",
  PENDING_VALIDATION: "PENDING_VALIDATION",
  REVOKED: "REVOKED",
  VALIDATION_TIMED_OUT: "VALIDATION_TIMED_OUT",
} as const;
/**
 * @public
 */
export type AcmCertificateStatus = (typeof AcmCertificateStatus)[keyof typeof AcmCertificateStatus];

/**
 * @public
 * @enum
 */
export const AcmCertificateType = {
  AMAZON_ISSUED: "AMAZON_ISSUED",
  IMPORTED: "IMPORTED",
  PRIVATE: "PRIVATE",
} as const;
/**
 * @public
 */
export type AcmCertificateType = (typeof AcmCertificateType)[keyof typeof AcmCertificateType];

/**
 * @public
 * @enum
 */
export const AcmeAccountStatus = {
  DEACTIVATED: "DEACTIVATED",
  REVOKED: "REVOKED",
  VALID: "VALID",
} as const;
/**
 * @public
 */
export type AcmeAccountStatus = (typeof AcmeAccountStatus)[keyof typeof AcmeAccountStatus];

/**
 * @public
 * @enum
 */
export const AcmeAuthorizationBehavior = {
  PRE_APPROVED: "PRE_APPROVED",
} as const;
/**
 * @public
 */
export type AcmeAuthorizationBehavior = (typeof AcmeAuthorizationBehavior)[keyof typeof AcmeAuthorizationBehavior];

/**
 * @public
 * @enum
 */
export const AcmeContact = {
  NOT_REQUIRED: "NOT_REQUIRED",
  REQUIRED: "REQUIRED",
} as const;
/**
 * @public
 */
export type AcmeContact = (typeof AcmeContact)[keyof typeof AcmeContact];

/**
 * @public
 * @enum
 */
export const AcmeDomainValidationFailureReason = {
  ACCESS_DENIED: "ACCESS_DENIED",
  DOMAIN_MISMATCH: "DOMAIN_MISMATCH",
  DOMAIN_NOT_ALLOWED: "DOMAIN_NOT_ALLOWED",
  ENDPOINT_NOT_ACTIVE: "ENDPOINT_NOT_ACTIVE",
  HOSTED_ZONE_NOT_FOUND: "HOSTED_ZONE_NOT_FOUND",
  INTERNAL_FAILURE: "INTERNAL_FAILURE",
  INVALID_CHANGE_BATCH: "INVALID_CHANGE_BATCH",
  INVALID_PUBLIC_DOMAIN: "INVALID_PUBLIC_DOMAIN",
  TIMED_OUT: "TIMED_OUT",
} as const;
/**
 * @public
 */
export type AcmeDomainValidationFailureReason =
  (typeof AcmeDomainValidationFailureReason)[keyof typeof AcmeDomainValidationFailureReason];

/**
 * @public
 * @enum
 */
export const DomainScopeOption = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type DomainScopeOption = (typeof DomainScopeOption)[keyof typeof DomainScopeOption];

/**
 * @public
 * @enum
 */
export const RecordType = {
  CNAME: "CNAME",
} as const;
/**
 * @public
 */
export type RecordType = (typeof RecordType)[keyof typeof RecordType];

/**
 * @public
 * @enum
 */
export const PrevalidationType = {
  DNS: "DNS",
  DNS_PREVALIDATION: "DNS_PREVALIDATION",
} as const;
/**
 * @public
 */
export type PrevalidationType = (typeof PrevalidationType)[keyof typeof PrevalidationType];

/**
 * @public
 * @enum
 */
export const AcmeDomainValidationStatus = {
  DELETING: "DELETING",
  INVALID: "INVALID",
  VALID: "VALID",
  VALIDATING: "VALIDATING",
} as const;
/**
 * @public
 */
export type AcmeDomainValidationStatus = (typeof AcmeDomainValidationStatus)[keyof typeof AcmeDomainValidationStatus];

/**
 * @public
 * @enum
 */
export const PublicKeyAlgorithm = {
  EC_PRIME256_V1: "EC_prime256v1",
  EC_SECP384_R1: "EC_secp384r1",
  RSA_2048: "RSA_2048",
} as const;
/**
 * @public
 */
export type PublicKeyAlgorithm = (typeof PublicKeyAlgorithm)[keyof typeof PublicKeyAlgorithm];

/**
 * @public
 * @enum
 */
export const AcmeEndpointStatus = {
  ACTIVE: "ACTIVE",
  CREATING: "CREATING",
  DELETING: "DELETING",
  FAILED: "FAILED",
} as const;
/**
 * @public
 */
export type AcmeEndpointStatus = (typeof AcmeEndpointStatus)[keyof typeof AcmeEndpointStatus];

/**
 * @public
 * @enum
 */
export const AcmFailureReason = {
  ADDITIONAL_VERIFICATION_REQUIRED: "ADDITIONAL_VERIFICATION_REQUIRED",
  CAA_ERROR: "CAA_ERROR",
  DOMAIN_NOT_ALLOWED: "DOMAIN_NOT_ALLOWED",
  DOMAIN_VALIDATION_DENIED: "DOMAIN_VALIDATION_DENIED",
  INVALID_PUBLIC_DOMAIN: "INVALID_PUBLIC_DOMAIN",
  NO_AVAILABLE_CONTACTS: "NO_AVAILABLE_CONTACTS",
  OTHER: "OTHER",
  PCA_ACCESS_DENIED: "PCA_ACCESS_DENIED",
  PCA_INVALID_ARGS: "PCA_INVALID_ARGS",
  PCA_INVALID_ARN: "PCA_INVALID_ARN",
  PCA_INVALID_DURATION: "PCA_INVALID_DURATION",
  PCA_INVALID_STATE: "PCA_INVALID_STATE",
  PCA_LIMIT_EXCEEDED: "PCA_LIMIT_EXCEEDED",
  PCA_NAME_CONSTRAINTS_VALIDATION: "PCA_NAME_CONSTRAINTS_VALIDATION",
  PCA_REQUEST_FAILED: "PCA_REQUEST_FAILED",
  PCA_RESOURCE_NOT_FOUND: "PCA_RESOURCE_NOT_FOUND",
  SLR_NOT_FOUND: "SLR_NOT_FOUND",
} as const;
/**
 * @public
 */
export type AcmFailureReason = (typeof AcmFailureReason)[keyof typeof AcmFailureReason];

/**
 * @public
 * @enum
 */
export const AcmMetadataCertificateExport = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type AcmMetadataCertificateExport =
  (typeof AcmMetadataCertificateExport)[keyof typeof AcmMetadataCertificateExport];

/**
 * @public
 * @enum
 */
export const AcmMetadataValidationMethod = {
  DNS: "DNS",
  EMAIL: "EMAIL",
  HTTP: "HTTP",
} as const;
/**
 * @public
 */
export type AcmMetadataValidationMethod =
  (typeof AcmMetadataValidationMethod)[keyof typeof AcmMetadataValidationMethod];

/**
 * @public
 * @enum
 */
export const AcmRenewalEligibility = {
  ELIGIBLE: "ELIGIBLE",
  INELIGIBLE: "INELIGIBLE",
} as const;
/**
 * @public
 */
export type AcmRenewalEligibility = (typeof AcmRenewalEligibility)[keyof typeof AcmRenewalEligibility];

/**
 * @public
 * @enum
 */
export const AcmRenewalStatus = {
  FAILED: "FAILED",
  PENDING_AUTO_RENEWAL: "PENDING_AUTO_RENEWAL",
  PENDING_VALIDATION: "PENDING_VALIDATION",
  SUCCESS: "SUCCESS",
} as const;
/**
 * @public
 */
export type AcmRenewalStatus = (typeof AcmRenewalStatus)[keyof typeof AcmRenewalStatus];

/**
 * @public
 * @enum
 */
export const AcmMetadataRevocationReason = {
  AFFILIATION_CHANGED: "AFFILIATION_CHANGED",
  A_A_COMPROMISE: "A_A_COMPROMISE",
  CA_COMPROMISE: "CA_COMPROMISE",
  CERTIFICATE_HOLD: "CERTIFICATE_HOLD",
  CESSATION_OF_OPERATION: "CESSATION_OF_OPERATION",
  KEY_COMPROMISE: "KEY_COMPROMISE",
  PRIVILEGE_WITHDRAWN: "PRIVILEGE_WITHDRAWN",
  REMOVE_FROM_CRL: "REMOVE_FROM_CRL",
  SUPERCEDED: "SUPERCEDED",
  SUPERSEDED: "SUPERSEDED",
  UNSPECIFIED: "UNSPECIFIED",
} as const;
/**
 * @public
 */
export type AcmMetadataRevocationReason =
  (typeof AcmMetadataRevocationReason)[keyof typeof AcmMetadataRevocationReason];

/**
 * @public
 * @enum
 */
export const AcmUpdateStatus = {
  FAILED: "FAILED",
  PENDING_DOMAIN_VALIDATION: "PENDING_DOMAIN_VALIDATION",
  SUCCESS: "SUCCESS",
} as const;
/**
 * @public
 */
export type AcmUpdateStatus = (typeof AcmUpdateStatus)[keyof typeof AcmUpdateStatus];

/**
 * @public
 * @enum
 */
export const AcmUpdateType = {
  DOMAIN_VALIDATION_METHOD: "DOMAIN_VALIDATION_METHOD",
} as const;
/**
 * @public
 */
export type AcmUpdateType = (typeof AcmUpdateType)[keyof typeof AcmUpdateType];

/**
 * @public
 * @enum
 */
export const AcmRevocationReason = {
  AFFILIATION_CHANGED: "AFFILIATION_CHANGED",
  A_A_COMPROMISE: "A_A_COMPROMISE",
  CA_COMPROMISE: "CA_COMPROMISE",
  CERTIFICATE_HOLD: "CERTIFICATE_HOLD",
  CESSATION_OF_OPERATION: "CESSATION_OF_OPERATION",
  KEY_COMPROMISE: "KEY_COMPROMISE",
  PRIVILEGE_WITHDRAWN: "PRIVILEGE_WITHDRAWN",
  REMOVE_FROM_CRL: "REMOVE_FROM_CRL",
  SUPERCEDED: "SUPERCEDED",
  SUPERSEDED: "SUPERSEDED",
  UNSPECIFIED: "UNSPECIFIED",
} as const;
/**
 * @public
 */
export type AcmRevocationReason = (typeof AcmRevocationReason)[keyof typeof AcmRevocationReason];

/**
 * @public
 * @enum
 */
export const DomainStatus = {
  FAILED: "FAILED",
  PENDING_VALIDATION: "PENDING_VALIDATION",
  SUCCESS: "SUCCESS",
} as const;
/**
 * @public
 */
export type DomainStatus = (typeof DomainStatus)[keyof typeof DomainStatus];

/**
 * @public
 * @enum
 */
export const ExtendedKeyUsageName = {
  ANY: "ANY",
  CODE_SIGNING: "CODE_SIGNING",
  CUSTOM: "CUSTOM",
  EMAIL_PROTECTION: "EMAIL_PROTECTION",
  IPSEC_END_SYSTEM: "IPSEC_END_SYSTEM",
  IPSEC_TUNNEL: "IPSEC_TUNNEL",
  IPSEC_USER: "IPSEC_USER",
  NONE: "NONE",
  OCSP_SIGNING: "OCSP_SIGNING",
  TIME_STAMPING: "TIME_STAMPING",
  TLS_WEB_CLIENT_AUTHENTICATION: "TLS_WEB_CLIENT_AUTHENTICATION",
  TLS_WEB_SERVER_AUTHENTICATION: "TLS_WEB_SERVER_AUTHENTICATION",
} as const;
/**
 * @public
 */
export type ExtendedKeyUsageName = (typeof ExtendedKeyUsageName)[keyof typeof ExtendedKeyUsageName];

/**
 * @public
 * @enum
 */
export const FailureReason = {
  ADDITIONAL_VERIFICATION_REQUIRED: "ADDITIONAL_VERIFICATION_REQUIRED",
  CAA_ERROR: "CAA_ERROR",
  DOMAIN_NOT_ALLOWED: "DOMAIN_NOT_ALLOWED",
  DOMAIN_VALIDATION_DENIED: "DOMAIN_VALIDATION_DENIED",
  INVALID_PUBLIC_DOMAIN: "INVALID_PUBLIC_DOMAIN",
  NO_AVAILABLE_CONTACTS: "NO_AVAILABLE_CONTACTS",
  OTHER: "OTHER",
  PCA_ACCESS_DENIED: "PCA_ACCESS_DENIED",
  PCA_INVALID_ARGS: "PCA_INVALID_ARGS",
  PCA_INVALID_ARN: "PCA_INVALID_ARN",
  PCA_INVALID_DURATION: "PCA_INVALID_DURATION",
  PCA_INVALID_STATE: "PCA_INVALID_STATE",
  PCA_LIMIT_EXCEEDED: "PCA_LIMIT_EXCEEDED",
  PCA_NAME_CONSTRAINTS_VALIDATION: "PCA_NAME_CONSTRAINTS_VALIDATION",
  PCA_REQUEST_FAILED: "PCA_REQUEST_FAILED",
  PCA_RESOURCE_NOT_FOUND: "PCA_RESOURCE_NOT_FOUND",
  SLR_NOT_FOUND: "SLR_NOT_FOUND",
} as const;
/**
 * @public
 */
export type FailureReason = (typeof FailureReason)[keyof typeof FailureReason];

/**
 * @public
 * @enum
 */
export const KeyAlgorithm = {
  EC_prime256v1: "EC_prime256v1",
  EC_secp384r1: "EC_secp384r1",
  EC_secp521r1: "EC_secp521r1",
  RSA_1024: "RSA_1024",
  RSA_2048: "RSA_2048",
  RSA_3072: "RSA_3072",
  RSA_4096: "RSA_4096",
} as const;
/**
 * @public
 */
export type KeyAlgorithm = (typeof KeyAlgorithm)[keyof typeof KeyAlgorithm];

/**
 * @public
 * @enum
 */
export const KeyUsageName = {
  ANY: "ANY",
  CERTIFICATE_SIGNING: "CERTIFICATE_SIGNING",
  CRL_SIGNING: "CRL_SIGNING",
  CUSTOM: "CUSTOM",
  DATA_ENCIPHERMENT: "DATA_ENCIPHERMENT",
  DECIPHER_ONLY: "DECIPHER_ONLY",
  DIGITAL_SIGNATURE: "DIGITAL_SIGNATURE",
  ENCHIPER_ONLY: "ENCIPHER_ONLY",
  KEY_AGREEMENT: "KEY_AGREEMENT",
  KEY_ENCIPHERMENT: "KEY_ENCIPHERMENT",
  NON_REPUDATION: "NON_REPUDIATION",
} as const;
/**
 * @public
 */
export type KeyUsageName = (typeof KeyUsageName)[keyof typeof KeyUsageName];

/**
 * @public
 * @enum
 */
export const CertificateTransparencyLoggingPreference = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type CertificateTransparencyLoggingPreference =
  (typeof CertificateTransparencyLoggingPreference)[keyof typeof CertificateTransparencyLoggingPreference];

/**
 * @public
 * @enum
 */
export const RevocationReason = {
  AFFILIATION_CHANGED: "AFFILIATION_CHANGED",
  A_A_COMPROMISE: "A_A_COMPROMISE",
  CA_COMPROMISE: "CA_COMPROMISE",
  CERTIFICATE_HOLD: "CERTIFICATE_HOLD",
  CESSATION_OF_OPERATION: "CESSATION_OF_OPERATION",
  KEY_COMPROMISE: "KEY_COMPROMISE",
  PRIVILEGE_WITHDRAWN: "PRIVILEGE_WITHDRAWN",
  REMOVE_FROM_CRL: "REMOVE_FROM_CRL",
  SUPERCEDED: "SUPERCEDED",
  SUPERSEDED: "SUPERSEDED",
  UNSPECIFIED: "UNSPECIFIED",
} as const;
/**
 * @public
 */
export type RevocationReason = (typeof RevocationReason)[keyof typeof RevocationReason];

/**
 * @public
 * @enum
 */
export const UpdateStatus = {
  FAILED: "FAILED",
  PENDING_DOMAIN_VALIDATION: "PENDING_DOMAIN_VALIDATION",
  SUCCESS: "SUCCESS",
} as const;
/**
 * @public
 */
export type UpdateStatus = (typeof UpdateStatus)[keyof typeof UpdateStatus];

/**
 * @public
 * @enum
 */
export const UpdateType = {
  DOMAIN_VALIDATION_METHOD: "DOMAIN_VALIDATION_METHOD",
} as const;
/**
 * @public
 */
export type UpdateType = (typeof UpdateType)[keyof typeof UpdateType];

/**
 * @public
 * @enum
 */
export const ComparisonOperator = {
  CONTAINS: "CONTAINS",
  EQUALS: "EQUALS",
} as const;
/**
 * @public
 */
export type ComparisonOperator = (typeof ComparisonOperator)[keyof typeof ComparisonOperator];

/**
 * @public
 * @enum
 */
export const CertificateHealthSeverity = {
  /**
   * The highest open finding is critical.
   */
  CRITICAL: "CRITICAL",
  /**
   * Rules apply to the certificate and it has no open findings.
   */
  HEALTHY: "HEALTHY",
  /**
   * The highest open finding is high.
   */
  HIGH: "HIGH",
  /**
   * The only open findings are informational.
   */
  INFORMATIONAL: "INFORMATIONAL",
  /**
   * The highest open finding is low.
   */
  LOW: "LOW",
  /**
   * The highest open finding is medium.
   */
  MEDIUM: "MEDIUM",
  /**
   * Findings were evaluated and no rule applies to the certificate, for example because it is not current in any
   * ACM certificate.
   */
  NOT_APPLICABLE: "NOT_APPLICABLE",
  /**
   * No evaluation has run for this certificate yet.
   */
  NOT_EVALUATED: "NOT_EVALUATED",
} as const;
/**
 * @public
 */
export type CertificateHealthSeverity = (typeof CertificateHealthSeverity)[keyof typeof CertificateHealthSeverity];

/**
 * @public
 * @enum
 */
export const TimeType = {
  DAYS: "DAYS",
  HOURS: "HOURS",
  MINUTES: "MINUTES",
} as const;
/**
 * @public
 */
export type TimeType = (typeof TimeType)[keyof typeof TimeType];

/**
 * @public
 * @enum
 */
export const InventoryNotificationChannel = {
  /**
   * An Amazon SNS topic.
   */
  SNS: "SNS",
} as const;
/**
 * @public
 */
export type InventoryNotificationChannel =
  (typeof InventoryNotificationChannel)[keyof typeof InventoryNotificationChannel];

/**
 * @public
 * @enum
 */
export const InventoryNotificationFrequency = {
  /**
   * One notification per certificate each day.
   */
  DAILY: "DAILY",
  /**
   * One notification per certificate.
   */
  ONCE: "ONCE",
  /**
   * One notification per certificate each week.
   */
  WEEKLY: "WEEKLY",
} as const;
/**
 * @public
 */
export type InventoryNotificationFrequency =
  (typeof InventoryNotificationFrequency)[keyof typeof InventoryNotificationFrequency];

/**
 * @public
 * @enum
 */
export const InventoryTier = {
  /**
   * The Essentials plan.
   */
  ESSENTIALS: "ESSENTIALS",
  /**
   * The Pro plan.
   */
  PRO: "PRO",
} as const;
/**
 * @public
 */
export type InventoryTier = (typeof InventoryTier)[keyof typeof InventoryTier];

/**
 * @public
 * @enum
 */
export const InventoryTierStatus = {
  /**
   * The plan is in effect.
   */
  ACTIVE: "ACTIVE",
  /**
   * The plan was requested and is not yet in effect.
   */
  PENDING: "PENDING",
} as const;
/**
 * @public
 */
export type InventoryTierStatus = (typeof InventoryTierStatus)[keyof typeof InventoryTierStatus];

/**
 * @public
 * @enum
 */
export const InventoryNotificationDeliveryStatusCode = {
  /**
   * The latest notification was delivered.
   */
  DELIVERED: "DELIVERED",
  /**
   * The latest notification could not be delivered. The configuration is kept.
   */
  DELIVERY_FAILED: "DELIVERY_FAILED",
  /**
   * The topic has not been verified since the latest save with Enabled true. Nothing is delivered.
   */
  PENDING_VERIFICATION: "PENDING_VERIFICATION",
  /**
   * The topic rejected the verification message, for example because its policy or key policy does not allow
   * AWS Certificate Manager to publish. Nothing is delivered.
   */
  VERIFICATION_FAILED: "VERIFICATION_FAILED",
  /**
   * The topic accepted a verification message. Notifications are delivered.
   */
  VERIFIED: "VERIFIED",
} as const;
/**
 * @public
 */
export type InventoryNotificationDeliveryStatusCode =
  (typeof InventoryNotificationDeliveryStatusCode)[keyof typeof InventoryNotificationDeliveryStatusCode];

/**
 * @public
 * @enum
 */
export const ProvisioningStatus = {
  /**
   * The feature is not set up.
   */
  DISABLED: "DISABLED",
  /**
   * The feature is being removed from the organization's accounts.
   */
  DISABLING: "DISABLING",
  /**
   * The feature is set up in every account in scope.
   */
  ENABLED: "ENABLED",
  /**
   * The feature is being set up in the organization's accounts.
   */
  ENABLING: "ENABLING",
  /**
   * Setup or removal stopped. ProvisioningStatusReason says why.
   */
  FAILED: "FAILED",
} as const;
/**
 * @public
 */
export type ProvisioningStatus = (typeof ProvisioningStatus)[keyof typeof ProvisioningStatus];

/**
 * @public
 * @enum
 */
export const ProvisioningStatusReasonCode = {
  /**
   * Setup or removal stopped for a reason that has no code of its own. The message describes the cause. For example,
   * a requested opt-in Region is not enabled in the management account or the delegated administrator account. The
   * message then names that account and each Region that is not enabled. After the account enables those Regions,
   * call PutInventoryConfiguration again with Status ENABLED to retry setup.
   */
  INTERNAL_FAILURE: "INTERNAL_FAILURE",
  /**
   * AWS Organizations trusted access for AWS Certificate Manager is turned off.
   */
  TRUSTED_ACCESS_DISABLED: "TRUSTED_ACCESS_DISABLED",
} as const;
/**
 * @public
 */
export type ProvisioningStatusReasonCode =
  (typeof ProvisioningStatusReasonCode)[keyof typeof ProvisioningStatusReasonCode];

/**
 * @public
 * @enum
 */
export const LifecycleManagementStatus = {
  /**
   * Certificate actions are off.
   */
  DISABLED: "DISABLED",
  /**
   * Certificate actions are on.
   */
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type LifecycleManagementStatus = (typeof LifecycleManagementStatus)[keyof typeof LifecycleManagementStatus];

/**
 * @public
 * @enum
 */
export const RegionalScopeMode = {
  /**
   * Collect from every Region. Regions must be absent.
   */
  ALL_REGIONS: "ALL_REGIONS",
  /**
   * Collect from every Region except the listed ones.
   */
  EXCLUDE: "EXCLUDE",
  /**
   * Collect only from the listed Regions.
   */
  INCLUDE: "INCLUDE",
} as const;
/**
 * @public
 */
export type RegionalScopeMode = (typeof RegionalScopeMode)[keyof typeof RegionalScopeMode];

/**
 * @public
 * @enum
 */
export const InventoryStatus = {
  /**
   * Collection is off, and the configuration is kept. If the organization has an ACM plan, a DISABLED request keeps
   * collection on until the plan ends at the end of the billing period. Status stays ENABLED until then.
   */
  DISABLED: "DISABLED",
  /**
   * Collection is on.
   */
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type InventoryStatus = (typeof InventoryStatus)[keyof typeof InventoryStatus];

/**
 * @public
 * @enum
 */
export const InventoryHighestFindingSeverityGroupBy = {
  /**
   * Breaks the severity groups down by InventoryCertificateType.
   */
  CERTIFICATE_TYPE: "CERTIFICATE_TYPE",
} as const;
/**
 * @public
 */
export type InventoryHighestFindingSeverityGroupBy =
  (typeof InventoryHighestFindingSeverityGroupBy)[keyof typeof InventoryHighestFindingSeverityGroupBy];

/**
 * @public
 * @enum
 */
export const InventoryAggregate = {
  /**
   * Groups certificates by fixed expiry windows. Each window counts whole days from the result's UpdatedAt to
   * NotAfter, rounded down. The windows are: expired, 0 to 7, 8 to 30, 31 to 60, 61 to 90, and 91 or more.
   */
  EXPIRY_WINDOW: "EXPIRY_WINDOW",
  /**
   * Groups certificates by InventoryCertificate.HighestFindingSeverity. Each group's Value is the
   * CertificateHealthSeverity value. The NOT_EVALUATED group counts the certificates whose findings have not been
   * evaluated yet. This is CertificateCount minus the evaluated groups. Like every ranked group, it is omitted when
   * its count is 0.
   */
  HIGHEST_FINDING_SEVERITY: "HIGHEST_FINDING_SEVERITY",
  /**
   * Groups certificates by usage presence. Value is "true" for certificates with at least one observed usage, and
   * "false" for certificates with none.
   */
  IN_USE: "IN_USE",
  /**
   * Groups certificates by X509Details.IssuanceType.
   */
  ISSUANCE_TYPE: "ISSUANCE_TYPE",
  /**
   * Groups certificates by X509Details.KeyAlgorithm. A key algorithm without its own InventoryKeyAlgorithm value
   * counts under OTHER.
   */
  KEY_ALGORITHM: "KEY_ALGORITHM",
  /**
   * Groups certificates by Region code.
   */
  REGION: "REGION",
} as const;
/**
 * @public
 */
export type InventoryAggregate = (typeof InventoryAggregate)[keyof typeof InventoryAggregate];

/**
 * @public
 * @enum
 */
export const InventoryCertificateType = {
  /**
   * A certificate that ACM issued and manages through Automatic Certificate Management Environment (ACME).
   */
  ACME: "ACME",
  /**
   * A certificate imported into ACM.
   */
  IMPORTED: "IMPORTED",
  /**
   * Any other certificate, such as one that AWS Private CA issued outside ACM, or one that is held in neither ACM
   * nor AWS Private CA.
   */
  OTHER: "OTHER",
  /**
   * A privately trusted certificate that ACM issued from AWS Private Certificate Authority (AWS Private CA).
   */
  PRIVATE_TLS: "PRIVATE_TLS",
  /**
   * A publicly trusted certificate that ACM issued.
   */
  PUBLIC_TLS: "PUBLIC_TLS",
} as const;
/**
 * @public
 */
export type InventoryCertificateType = (typeof InventoryCertificateType)[keyof typeof InventoryCertificateType];

/**
 * @public
 * @enum
 */
export const InventoryAggregateStatus = {
  /**
   * The aggregate was computed, and Groups holds the result.
   */
  COMPLETE: "COMPLETE",
  /**
   * The precomputed data for this aggregate is not ready, so Groups and UpdatedAt are absent. For example,
   * EXPIRY_WINDOW is FAILED before its counts are first computed, and when its latest computation is more than 48
   * hours old. HIGHEST_FINDING_SEVERITY with GroupBy is FAILED until the organization's per-type counts have first
   * been computed. Other aggregates in the same response are not affected. Retry later.
   */
  FAILED: "FAILED",
} as const;
/**
 * @public
 */
export type InventoryAggregateStatus = (typeof InventoryAggregateStatus)[keyof typeof InventoryAggregateStatus];

/**
 * @public
 * @enum
 */
export const SortBy = {
  CREATED_AT: "CREATED_AT",
} as const;
/**
 * @public
 */
export type SortBy = (typeof SortBy)[keyof typeof SortBy];

/**
 * @public
 * @enum
 */
export const SortOrder = {
  ASCENDING: "ASCENDING",
  DESCENDING: "DESCENDING",
} as const;
/**
 * @public
 */
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];

/**
 * @public
 * @enum
 */
export const FindingSeverity = {
  /**
   * Needs action now: the certificate is failing or about to fail.
   */
  CRITICAL: "CRITICAL",
  /**
   * Serious: the certificate fails soon unless someone acts.
   */
  HIGH: "HIGH",
  /**
   * Worth knowing; no action needed.
   */
  INFORMATIONAL: "INFORMATIONAL",
  /**
   * Minor: worth cleaning up.
   */
  LOW: "LOW",
  /**
   * Should be fixed: left alone, the problem can cause a failure later.
   */
  MEDIUM: "MEDIUM",
} as const;
/**
 * @public
 */
export type FindingSeverity = (typeof FindingSeverity)[keyof typeof FindingSeverity];

/**
 * @public
 * @enum
 */
export const FindingReason = {
  /**
   * Returned by NO_USAGE_EVIDENCE. Every current certificate in the series is expired or revoked, and none is in
   * use.
   */
  EXPIRED_NOT_IN_USE: "EXPIRED_NOT_IN_USE",
  /**
   * Returned by NO_USAGE_EVIDENCE. The inventory can observe where the certificate is used, and no usage has been
   * observed.
   */
  NOT_IN_USE: "NOT_IN_USE",
  /**
   * Returned by NO_USAGE_EVIDENCE. The certificate is imported, issued through ACME, or exported, so it might be
   * used outside ACM-integrated services, where the inventory cannot observe its usage.
   */
  USAGE_NOT_OBSERVABLE: "USAGE_NOT_OBSERVABLE",
} as const;
/**
 * @public
 */
export type FindingReason = (typeof FindingReason)[keyof typeof FindingReason];

/**
 * @public
 * @enum
 */
export const FindingRuleId = {
  /**
   * ACM has not renewed the series, and the valid current certificate that expires first is past the point where
   * renewal should have started.
   */
  ACM_RENEWAL_OVERDUE: "ACM_RENEWAL_OVERDUE",
  /**
   * A resource uses a current certificate in the series that is expired or revoked. At least one other current
   * certificate in the series is valid. Move the resource to a valid certificate. If no current certificate in the
   * series is valid, NO_VALID_CERTIFICATE is returned instead, so the two rules never apply to the same series.
   */
  EXPIRED_CERTIFICATE_IN_USE: "EXPIRED_CERTIFICATE_IN_USE",
  /**
   * ACM does not renew the series, because it was imported or issued through ACME, and the valid current certificate
   * that expires first is within its expiry window. By default, the window is 45 days. For a certificate valid less than 141 days,
   * the window is a third of its validity, minus 2 days. For an ACME certificate, the window is at most 25 days. The
   * rule does not apply to a certificate valid 51 days or less.
   */
  EXPIRING_SOON: "EXPIRING_SOON",
  /**
   * No current certificate in the series has an observed usage.
   */
  NO_USAGE_EVIDENCE: "NO_USAGE_EVIDENCE",
  /**
   * Every current certificate in the series is expired or revoked, and the series is in use. If at least one current
   * certificate is valid and a resource uses an expired or revoked one, EXPIRED_CERTIFICATE_IN_USE is returned
   * instead.
   */
  NO_VALID_CERTIFICATE: "NO_VALID_CERTIFICATE",
} as const;
/**
 * @public
 */
export type FindingRuleId = (typeof FindingRuleId)[keyof typeof FindingRuleId];

/**
 * @public
 * @enum
 */
export const TotalCountRelation = {
  /**
   * The count is a lower bound: at least this many match.
   */
  AT_LEAST: "AT_LEAST",
  /**
   * The count is exact.
   */
  EXACT: "EXACT",
} as const;
/**
 * @public
 */
export type TotalCountRelation = (typeof TotalCountRelation)[keyof typeof TotalCountRelation];

/**
 * @public
 * @enum
 */
export const InventoryAssociationStatus = {
  /**
   * The ACM certificate holds this certificate now.
   */
  CURRENT: "CURRENT",
  /**
   * A renewal or reimport replaced this certificate in the ACM certificate.
   */
  REPLACED: "REPLACED",
} as const;
/**
 * @public
 */
export type InventoryAssociationStatus = (typeof InventoryAssociationStatus)[keyof typeof InventoryAssociationStatus];

/**
 * @public
 * @enum
 */
export const IssuanceType = {
  /**
   * Issued by AWS Certificate Manager.
   */
  AMAZON_ISSUED: "AMAZON_ISSUED",
  /**
   * Issued elsewhere and observed in use, without being held in AWS Certificate Manager (ACM).
   */
  EXTERNAL: "EXTERNAL",
  /**
   * Issued elsewhere and imported into AWS Certificate Manager (ACM).
   */
  IMPORTED: "IMPORTED",
  /**
   * Issued by a certificate authority in AWS Private CA without ACM, such as through the AWS Private CA
   * IssueCertificate operation. ACM does not manage or renew it.
   */
  PRIVATE_CA_DIRECT: "PRIVATE_CA_DIRECT",
  /**
   * Issued by AWS Certificate Manager (ACM) from a certificate authority in AWS Private Certificate Authority (AWS
   * Private CA). ACM manages and renews it.
   */
  PRIVATE_CA_ISSUED: "PRIVATE_CA_ISSUED",
} as const;
/**
 * @public
 */
export type IssuanceType = (typeof IssuanceType)[keyof typeof IssuanceType];

/**
 * @public
 * @enum
 */
export const PrivateCaKeyStorageSecurityStandard = {
  CCPC_LEVEL_1_OR_HIGHER: "CCPC_LEVEL_1_OR_HIGHER",
  FIPS_140_2_LEVEL_2_OR_HIGHER: "FIPS_140_2_LEVEL_2_OR_HIGHER",
  FIPS_140_2_LEVEL_3_OR_HIGHER: "FIPS_140_2_LEVEL_3_OR_HIGHER",
} as const;
/**
 * @public
 */
export type PrivateCaKeyStorageSecurityStandard =
  (typeof PrivateCaKeyStorageSecurityStandard)[keyof typeof PrivateCaKeyStorageSecurityStandard];

/**
 * @public
 * @enum
 */
export const PrivateCaMetadataCertificateAuthorityStatus = {
  ACTIVE: "ACTIVE",
  CREATING: "CREATING",
  DELETED: "DELETED",
  DISABLED: "DISABLED",
  EXPIRED: "EXPIRED",
  FAILED: "FAILED",
  PENDING_CERTIFICATE: "PENDING_CERTIFICATE",
} as const;
/**
 * @public
 */
export type PrivateCaMetadataCertificateAuthorityStatus =
  (typeof PrivateCaMetadataCertificateAuthorityStatus)[keyof typeof PrivateCaMetadataCertificateAuthorityStatus];

/**
 * @public
 * @enum
 */
export const PrivateCaCertificateAuthorityType = {
  ROOT: "ROOT",
  SUBORDINATE: "SUBORDINATE",
} as const;
/**
 * @public
 */
export type PrivateCaCertificateAuthorityType =
  (typeof PrivateCaCertificateAuthorityType)[keyof typeof PrivateCaCertificateAuthorityType];

/**
 * @public
 * @enum
 */
export const PrivateCaCertificateAuthorityUsageMode = {
  GENERAL_PURPOSE: "GENERAL_PURPOSE",
  SHORT_LIVED_CERTIFICATE: "SHORT_LIVED_CERTIFICATE",
} as const;
/**
 * @public
 */
export type PrivateCaCertificateAuthorityUsageMode =
  (typeof PrivateCaCertificateAuthorityUsageMode)[keyof typeof PrivateCaCertificateAuthorityUsageMode];

/**
 * @public
 * @enum
 */
export const RelatedResourceType = {
  /**
   * A certificate in AWS Certificate Manager (ACM).
   */
  ACM_CERTIFICATE: "ACM_CERTIFICATE",
  /**
   * A certificate that AWS Private CA issued.
   */
  PCA_CERTIFICATE: "PCA_CERTIFICATE",
  /**
   * A certificate authority in AWS Private CA.
   */
  PCA_CERTIFICATE_AUTHORITY: "PCA_CERTIFICATE_AUTHORITY",
} as const;
/**
 * @public
 */
export type RelatedResourceType = (typeof RelatedResourceType)[keyof typeof RelatedResourceType];

/**
 * @public
 * @enum
 */
export const UsageTargetResourceType = {
  /**
   * A Kubernetes pod in an Amazon EKS cluster. Value is namespace/pod-name/pod-UID.
   */
  EKS_POD: "EKS_POD",
  /**
   * A host, named by its host name.
   */
  HOST: "HOST",
} as const;
/**
 * @public
 */
export type UsageTargetResourceType = (typeof UsageTargetResourceType)[keyof typeof UsageTargetResourceType];

/**
 * @public
 * @enum
 */
export const PrivateCaRevocationReason = {
  AFFILIATION_CHANGED: "AFFILIATION_CHANGED",
  A_A_COMPROMISE: "A_A_COMPROMISE",
  CERTIFICATE_AUTHORITY_COMPROMISE: "CERTIFICATE_AUTHORITY_COMPROMISE",
  CESSATION_OF_OPERATION: "CESSATION_OF_OPERATION",
  KEY_COMPROMISE: "KEY_COMPROMISE",
  PRIVILEGE_WITHDRAWN: "PRIVILEGE_WITHDRAWN",
  SUPERSEDED: "SUPERSEDED",
  UNSPECIFIED: "UNSPECIFIED",
} as const;
/**
 * @public
 */
export type PrivateCaRevocationReason = (typeof PrivateCaRevocationReason)[keyof typeof PrivateCaRevocationReason];

/**
 * @public
 * @enum
 */
export const SearchCertificatesSortBy = {
  ACME_ACCOUNT_ID: "ACME_ACCOUNT_ID",
  ACME_ENDPOINT_ARN: "ACME_ENDPOINT_ARN",
  CERTIFICATE_ARN: "CERTIFICATE_ARN",
  CERTIFICATE_KEY_PAIR_ORIGIN: "CERTIFICATE_KEY_PAIR_ORIGIN",
  COMMON_NAME: "COMMON_NAME",
  CREATED_AT: "CREATED_AT",
  EXPORTED: "EXPORTED",
  EXPORT_OPTION: "EXPORT_OPTION",
  IMPORTED_AT: "IMPORTED_AT",
  IN_USE: "IN_USE",
  ISSUED_AT: "ISSUED_AT",
  KEY_ALGORITHM: "KEY_ALGORITHM",
  MANAGED_BY: "MANAGED_BY",
  NOT_AFTER: "NOT_AFTER",
  NOT_BEFORE: "NOT_BEFORE",
  RENEWAL_ELIGIBILITY: "RENEWAL_ELIGIBILITY",
  RENEWAL_STATUS: "RENEWAL_STATUS",
  REVOKED_AT: "REVOKED_AT",
  STATUS: "STATUS",
  TYPE: "TYPE",
  VALIDATION_METHOD: "VALIDATION_METHOD",
} as const;
/**
 * @public
 */
export type SearchCertificatesSortBy = (typeof SearchCertificatesSortBy)[keyof typeof SearchCertificatesSortBy];

/**
 * @public
 * @enum
 */
export const SearchCertificatesSortOrder = {
  ASCENDING: "ASCENDING",
  DESCENDING: "DESCENDING",
} as const;
/**
 * @public
 */
export type SearchCertificatesSortOrder =
  (typeof SearchCertificatesSortOrder)[keyof typeof SearchCertificatesSortOrder];

/**
 * @public
 * @enum
 */
export const DomainMatch = {
  /**
   * Every name that contains the value anywhere. The value must be at least 3 characters.
   */
  CONTAINS: "CONTAINS",
  /**
   * The name exactly.
   */
  EQUALS: "EQUALS",
  /**
   * The name and every name under it.
   */
  IN_DOMAIN: "IN_DOMAIN",
} as const;
/**
 * @public
 */
export type DomainMatch = (typeof DomainMatch)[keyof typeof DomainMatch];

/**
 * @public
 * @enum
 */
export const InventoryKeyAlgorithm = {
  /**
   * Elliptic curve P-256 (prime256v1).
   */
  EC_PRIME256V1: "EC_prime256v1",
  /**
   * Elliptic curve P-384 (secp384r1).
   */
  EC_SECP384R1: "EC_secp384r1",
  /**
   * Elliptic curve P-521 (secp521r1).
   */
  EC_SECP521R1: "EC_secp521r1",
  /**
   * EdDSA with the Ed25519 curve.
   */
  ED25519: "ED25519",
  /**
   * EdDSA with the Ed448 curve.
   */
  ED448: "ED448",
  /**
   * A key algorithm that has no value of its own in this list.
   */
  OTHER: "OTHER",
  /**
   * RSA with a 1024-bit key.
   */
  RSA_1024: "RSA_1024",
  /**
   * RSA with a 2048-bit key.
   */
  RSA_2048: "RSA_2048",
  /**
   * RSA with a 3072-bit key.
   */
  RSA_3072: "RSA_3072",
  /**
   * RSA with a 4096-bit key.
   */
  RSA_4096: "RSA_4096",
} as const;
/**
 * @public
 */
export type InventoryKeyAlgorithm = (typeof InventoryKeyAlgorithm)[keyof typeof InventoryKeyAlgorithm];

/**
 * @public
 * @enum
 */
export const MaterialType = {
  /**
   * An X.509 certificate.
   */
  X509_CERTIFICATE: "X509_CERTIFICATE",
} as const;
/**
 * @public
 */
export type MaterialType = (typeof MaterialType)[keyof typeof MaterialType];

/**
 * @public
 * @enum
 */
export const PrivateCaCertificateAuthorityRelationship = {
  /**
   * The certificate is the certificate authority's own certificate.
   */
  CA_CERTIFICATE: "CA_CERTIFICATE",
  /**
   * The certificate authority issued the certificate.
   */
  ISSUED_BY: "ISSUED_BY",
} as const;
/**
 * @public
 */
export type PrivateCaCertificateAuthorityRelationship =
  (typeof PrivateCaCertificateAuthorityRelationship)[keyof typeof PrivateCaCertificateAuthorityRelationship];

/**
 * @public
 * @enum
 */
export const InventoryUsageStatus = {
  /**
   * Observed in use at least once.
   */
  IN_USE: "IN_USE",
  /**
   * No observed usages.
   */
  NOT_IN_USE: "NOT_IN_USE",
} as const;
/**
 * @public
 */
export type InventoryUsageStatus = (typeof InventoryUsageStatus)[keyof typeof InventoryUsageStatus];

/**
 * @public
 * @enum
 */
export const SortField = {
  /**
   * HighestFindingSeverity, in severity order. Descending order is CRITICAL, HIGH, MEDIUM, LOW, INFORMATIONAL,
   * HEALTHY, NOT_APPLICABLE, then NOT_EVALUATED. Ascending order is the reverse. NOT_EVALUATED ranks below every
   * evaluated severity, so it sorts last when descending and first when ascending.
   */
  HIGHEST_FINDING_SEVERITY: "HIGHEST_FINDING_SEVERITY",
  /**
   * The end of the validity period.
   */
  NOT_AFTER: "NOT_AFTER",
  /**
   * The start of the validity period.
   */
  NOT_BEFORE: "NOT_BEFORE",
  /**
   * The subject distinguished name, compared character by character as stored. Certificates without a
   * subject sort last.
   */
  SUBJECT: "SUBJECT",
  /**
   * The number of observed usages.
   */
  USAGE_COUNT: "USAGE_COUNT",
} as const;
/**
 * @public
 */
export type SortField = (typeof SortField)[keyof typeof SortField];

/**
 * @public
 * @enum
 */
export const InventorySortOrder = {
  /**
   * Smallest or earliest first.
   */
  ASCENDING: "ASCENDING",
  /**
   * Largest or latest first.
   */
  DESCENDING: "DESCENDING",
} as const;
/**
 * @public
 */
export type InventorySortOrder = (typeof InventorySortOrder)[keyof typeof InventorySortOrder];

/**
 * @public
 * @enum
 */
export const PrivateCaCrlType = {
  COMPLETE: "COMPLETE",
  PARTITIONED: "PARTITIONED",
} as const;
/**
 * @public
 */
export type PrivateCaCrlType = (typeof PrivateCaCrlType)[keyof typeof PrivateCaCrlType];

/**
 * @public
 * @enum
 */
export const PrivateCaS3ObjectAcl = {
  BUCKET_OWNER_FULL_CONTROL: "BUCKET_OWNER_FULL_CONTROL",
  PUBLIC_READ: "PUBLIC_READ",
} as const;
/**
 * @public
 */
export type PrivateCaS3ObjectAcl = (typeof PrivateCaS3ObjectAcl)[keyof typeof PrivateCaS3ObjectAcl];

/**
 * @public
 * @enum
 */
export const PrivateCaCertificateAuthorityStatus = {
  ACTIVE: "ACTIVE",
  CREATING: "CREATING",
  DELETED: "DELETED",
  DISABLED: "DISABLED",
  EXPIRED: "EXPIRED",
  FAILED: "FAILED",
  PENDING_CERTIFICATE: "PENDING_CERTIFICATE",
} as const;
/**
 * @public
 */
export type PrivateCaCertificateAuthorityStatus =
  (typeof PrivateCaCertificateAuthorityStatus)[keyof typeof PrivateCaCertificateAuthorityStatus];
