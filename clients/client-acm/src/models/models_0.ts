// smithy-typescript generated code
import type {
  AccountScopeMode,
  AcmCertificateArnMatch,
  AcmCertificateExport,
  AcmCertificateKeyPairOrigin,
  AcmCertificateManagedBy,
  AcmCertificateStatus,
  AcmCertificateType,
  AcmeAccountStatus,
  AcmeAuthorizationBehavior,
  AcmeContact,
  AcmeDomainValidationFailureReason,
  AcmeDomainValidationStatus,
  AcmeEndpointStatus,
  AcmFailureReason,
  AcmMetadataCertificateExport,
  AcmMetadataRevocationReason,
  AcmMetadataValidationMethod,
  AcmRenewalEligibility,
  AcmRenewalStatus,
  AcmRevocationReason,
  AcmUpdateStatus,
  AcmUpdateType,
  AcmValidationMethod,
  CertificateExport,
  CertificateHealthSeverity,
  CertificateKeyPairOrigin,
  CertificateManagedBy,
  CertificateStatus,
  CertificateTransparencyLoggingPreference,
  CertificateType,
  CertificateUsage,
  ComparisonOperator,
  DomainMatch,
  DomainScopeOption,
  DomainStatus,
  ExtendedKeyUsageName,
  FailureReason,
  FindingReason,
  FindingRuleId,
  FindingSeverity,
  InventoryAggregate,
  InventoryAggregateStatus,
  InventoryAssociationStatus,
  InventoryCertificateType,
  InventoryHighestFindingSeverityGroupBy,
  InventoryKeyAlgorithm,
  InventoryNotificationChannel,
  InventoryNotificationDeliveryStatusCode,
  InventoryNotificationFrequency,
  InventorySortOrder,
  InventoryStatus,
  InventoryTier,
  InventoryTierStatus,
  InventoryUsageStatus,
  IssuanceType,
  KeyAlgorithm,
  KeyUsageName,
  LifecycleManagementStatus,
  MaterialType,
  PrevalidationType,
  PrivateCaCertificateAuthorityRelationship,
  PrivateCaCertificateAuthorityStatus,
  PrivateCaCertificateAuthorityType,
  PrivateCaCertificateAuthorityUsageMode,
  PrivateCaCrlType,
  PrivateCaKeyStorageSecurityStandard,
  PrivateCaMetadataCertificateAuthorityStatus,
  PrivateCaRevocationReason,
  PrivateCaS3ObjectAcl,
  ProvisioningStatus,
  ProvisioningStatusReasonCode,
  PublicKeyAlgorithm,
  RecordType,
  RegionalScopeMode,
  RelatedResourceType,
  RenewalEligibility,
  RenewalStatus,
  RevocationReason,
  RootHierarchyType,
  SearchCertificatesSortBy,
  SearchCertificatesSortOrder,
  SortBy,
  SortField,
  SortOrder,
  TimeType,
  TotalCountRelation,
  UpdateStatus,
  UpdateType,
  UsageTargetResourceType,
  ValidationMethod,
} from "./enums";

/**
 * The accounts to collect from, selected by account ID, by organizational unit, or both. When Mode is INCLUDE or
 * EXCLUDE, AccountIds or OrganizationalUnitIds must list at least one ID. An empty list counts as absent.
 * @public
 */
export interface AccountScope {
  /**
   * How AccountIds and OrganizationalUnitIds are applied.
   * @public
   */
  Mode: AccountScopeMode | undefined;

  /**
   * The organizational units to include or exclude.
   * @public
   */
  OrganizationalUnitIds?: string[] | undefined;

  /**
   * The accounts to include or exclude.
   * @public
   */
  AccountIds?: string[] | undefined;
}

/**
 * An ACM certificate ARN, and which of its certificates to match. An ACM certificate holds one certificate at a time,
 * and a renewal or reimport replaces it.
 * - CURRENT matches the certificate it holds now. This is the one ListInventoryRelatedResources reports with
 *   AssociationStatus CURRENT.
 * - ANY matches every certificate it has held, including the current one.
 *
 * Both reflect the inventory as of its last update of each certificate. An ARN the inventory has not collected matches
 * nothing.
 * @public
 */
export interface AcmCertificateArnPredicate {
  /**
   * The ARN of the ACM certificate.
   * @public
   */
  Value: string | undefined;

  /**
   * Which of the ACM certificate's certificates to match.
   * @public
   */
  Match: AcmCertificateArnMatch | undefined;
}

/**
 * <p>Contains ACM-specific metadata about a certificate.</p>
 * @public
 */
export interface AcmCertificateMetadata {
  /**
   * <p>The time at which the certificate was requested.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>Indicates whether the certificate has been exported.</p>
   * @public
   */
  Exported?: boolean | undefined;

  /**
   * <p>The date and time when the certificate was imported. This value exists only when the certificate type is <code>IMPORTED</code>. </p>
   * @public
   */
  ImportedAt?: Date | undefined;

  /**
   * <p>Indicates whether the certificate is currently in use by an Amazon Web Services service.</p>
   * @public
   */
  InUse?: boolean | undefined;

  /**
   * <p>The time at which the certificate was issued. This value exists only when the certificate type is <code>AMAZON_ISSUED</code>. </p>
   * @public
   */
  IssuedAt?: Date | undefined;

  /**
   * <p>Specifies whether the certificate is eligible for renewal. At this time, only exported private certificates can be renewed with the <a>RenewCertificate</a> command.</p>
   * @public
   */
  RenewalEligibility?: RenewalEligibility | undefined;

  /**
   * <p>The time at which the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. </p>
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * <p>The status of the certificate.</p> <p>A certificate enters status PENDING_VALIDATION upon being requested, unless it fails for any of the reasons given in the troubleshooting topic <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-failed.html">Certificate request fails</a>. ACM makes repeated attempts to validate a certificate for 72 hours and then times out. If a certificate shows status FAILED or VALIDATION_TIMED_OUT, delete the request, correct the issue with <a href="https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-validation.html">Email validation</a>, and try again. If validation succeeds, the certificate enters status ISSUED. </p>
   * @public
   */
  Status?: CertificateStatus | undefined;

  /**
   * <p>The renewal status of the certificate.</p>
   * @public
   */
  RenewalStatus?: RenewalStatus | undefined;

  /**
   * <p>The source of the certificate. For certificates provided by ACM, this value is <code>AMAZON_ISSUED</code>. For certificates that you imported with <a>ImportCertificate</a>, this value is <code>IMPORTED</code>. ACM does not provide <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for imported certificates. For more information about the differences between certificates that you import and those that ACM provides, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing Certificates</a> in the <i>Certificate Manager User Guide</i>. </p>
   * @public
   */
  Type?: CertificateType | undefined;

  /**
   * <p>Indicates whether the certificate can be exported.</p>
   * @public
   */
  ExportOption?: CertificateExport | undefined;

  /**
   * <p>Identifies the Amazon Web Services service that manages the certificate issued by ACM.</p>
   * @public
   */
  ManagedBy?: CertificateManagedBy | undefined;

  /**
   * <p>Specifies the domain validation method.</p>
   * @public
   */
  ValidationMethod?: ValidationMethod | undefined;

  /**
   * <p>The origin of the certificate's key pair.</p>
   * @public
   */
  CertificateKeyPairOrigin?: CertificateKeyPairOrigin | undefined;

  /**
   * <p>The ARN of the ACME endpoint used to issue the certificate.</p>
   * @public
   */
  AcmeEndpointArn?: string | undefined;

  /**
   * <p>The ACME account identifier associated with the certificate.</p>
   * @public
   */
  AcmeAccountId?: string | undefined;

  /**
   * <p>The Extended Key Usage profile of the certificate. This value exists only for Amazon N2 certificates. If <code>CertificateUsage</code> was omitted from the request, this value is <code>CLIENT_AND_SERVER_AUTH</code>.</p>
   * @public
   */
  CertificateUsage?: CertificateUsage | undefined;

  /**
   * <p>The root hierarchy from which the certificate was issued. This value exists only for Amazon N2 certificates, which have a <code>Type</code> of <code>AMAZON_ISSUED</code>.</p>
   * @public
   */
  RootHierarchyType?: RootHierarchyType | undefined;
}

/**
 * <p>Filters certificates by ACM metadata.</p>
 * @public
 */
export type AcmCertificateMetadataFilter =
  | AcmCertificateMetadataFilter.AcmeAccountIdMember
  | AcmCertificateMetadataFilter.AcmeEndpointArnMember
  | AcmCertificateMetadataFilter.CertificateKeyPairOriginMember
  | AcmCertificateMetadataFilter.ExportOptionMember
  | AcmCertificateMetadataFilter.ExportedMember
  | AcmCertificateMetadataFilter.InUseMember
  | AcmCertificateMetadataFilter.ManagedByMember
  | AcmCertificateMetadataFilter.RenewalStatusMember
  | AcmCertificateMetadataFilter.RootHierarchyTypeMember
  | AcmCertificateMetadataFilter.StatusMember
  | AcmCertificateMetadataFilter.TypeMember
  | AcmCertificateMetadataFilter.ValidationMethodMember
  | AcmCertificateMetadataFilter.$UnknownMember;

/**
 * @public
 */
export namespace AcmCertificateMetadataFilter {
  /**
   * <p>Filter by certificate status.</p>
   * @public
   */
  export interface StatusMember {
    Status: CertificateStatus;
    RenewalStatus?: never;
    Type?: never;
    InUse?: never;
    Exported?: never;
    ExportOption?: never;
    ManagedBy?: never;
    ValidationMethod?: never;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn?: never;
    AcmeAccountId?: never;
    RootHierarchyType?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by certificate renewal status.</p>
   * @public
   */
  export interface RenewalStatusMember {
    Status?: never;
    RenewalStatus: RenewalStatus;
    Type?: never;
    InUse?: never;
    Exported?: never;
    ExportOption?: never;
    ManagedBy?: never;
    ValidationMethod?: never;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn?: never;
    AcmeAccountId?: never;
    RootHierarchyType?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by certificate type.</p>
   * @public
   */
  export interface TypeMember {
    Status?: never;
    RenewalStatus?: never;
    Type: CertificateType;
    InUse?: never;
    Exported?: never;
    ExportOption?: never;
    ManagedBy?: never;
    ValidationMethod?: never;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn?: never;
    AcmeAccountId?: never;
    RootHierarchyType?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by whether the certificate is in use.</p>
   * @public
   */
  export interface InUseMember {
    Status?: never;
    RenewalStatus?: never;
    Type?: never;
    InUse: boolean;
    Exported?: never;
    ExportOption?: never;
    ManagedBy?: never;
    ValidationMethod?: never;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn?: never;
    AcmeAccountId?: never;
    RootHierarchyType?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by whether the certificate has been exported.</p>
   * @public
   */
  export interface ExportedMember {
    Status?: never;
    RenewalStatus?: never;
    Type?: never;
    InUse?: never;
    Exported: boolean;
    ExportOption?: never;
    ManagedBy?: never;
    ValidationMethod?: never;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn?: never;
    AcmeAccountId?: never;
    RootHierarchyType?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by certificate export option.</p>
   * @public
   */
  export interface ExportOptionMember {
    Status?: never;
    RenewalStatus?: never;
    Type?: never;
    InUse?: never;
    Exported?: never;
    ExportOption: CertificateExport;
    ManagedBy?: never;
    ValidationMethod?: never;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn?: never;
    AcmeAccountId?: never;
    RootHierarchyType?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by the entity that manages the certificate.</p>
   * @public
   */
  export interface ManagedByMember {
    Status?: never;
    RenewalStatus?: never;
    Type?: never;
    InUse?: never;
    Exported?: never;
    ExportOption?: never;
    ManagedBy: CertificateManagedBy;
    ValidationMethod?: never;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn?: never;
    AcmeAccountId?: never;
    RootHierarchyType?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by validation method.</p>
   * @public
   */
  export interface ValidationMethodMember {
    Status?: never;
    RenewalStatus?: never;
    Type?: never;
    InUse?: never;
    Exported?: never;
    ExportOption?: never;
    ManagedBy?: never;
    ValidationMethod: ValidationMethod;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn?: never;
    AcmeAccountId?: never;
    RootHierarchyType?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by certificate key pair origin.</p>
   * @public
   */
  export interface CertificateKeyPairOriginMember {
    Status?: never;
    RenewalStatus?: never;
    Type?: never;
    InUse?: never;
    Exported?: never;
    ExportOption?: never;
    ManagedBy?: never;
    ValidationMethod?: never;
    CertificateKeyPairOrigin: CertificateKeyPairOrigin;
    AcmeEndpointArn?: never;
    AcmeAccountId?: never;
    RootHierarchyType?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by ACME endpoint ARN.</p>
   * @public
   */
  export interface AcmeEndpointArnMember {
    Status?: never;
    RenewalStatus?: never;
    Type?: never;
    InUse?: never;
    Exported?: never;
    ExportOption?: never;
    ManagedBy?: never;
    ValidationMethod?: never;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn: string;
    AcmeAccountId?: never;
    RootHierarchyType?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by ACME account identifier.</p>
   * @public
   */
  export interface AcmeAccountIdMember {
    Status?: never;
    RenewalStatus?: never;
    Type?: never;
    InUse?: never;
    Exported?: never;
    ExportOption?: never;
    ManagedBy?: never;
    ValidationMethod?: never;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn?: never;
    AcmeAccountId: string;
    RootHierarchyType?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by root hierarchy type. Specify <code>N2_AMAZON_MANAGED</code> or <code>N2_SFG2_AMAZON_MANAGED</code> to return Amazon N2 certificates.</p>
   * @public
   */
  export interface RootHierarchyTypeMember {
    Status?: never;
    RenewalStatus?: never;
    Type?: never;
    InUse?: never;
    Exported?: never;
    ExportOption?: never;
    ManagedBy?: never;
    ValidationMethod?: never;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn?: never;
    AcmeAccountId?: never;
    RootHierarchyType: RootHierarchyType;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Status?: never;
    RenewalStatus?: never;
    Type?: never;
    InUse?: never;
    Exported?: never;
    ExportOption?: never;
    ManagedBy?: never;
    ValidationMethod?: never;
    CertificateKeyPairOrigin?: never;
    AcmeEndpointArn?: never;
    AcmeAccountId?: never;
    RootHierarchyType?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Status: (value: CertificateStatus) => T;
    RenewalStatus: (value: RenewalStatus) => T;
    Type: (value: CertificateType) => T;
    InUse: (value: boolean) => T;
    Exported: (value: boolean) => T;
    ExportOption: (value: CertificateExport) => T;
    ManagedBy: (value: CertificateManagedBy) => T;
    ValidationMethod: (value: ValidationMethod) => T;
    CertificateKeyPairOrigin: (value: CertificateKeyPairOrigin) => T;
    AcmeEndpointArn: (value: string) => T;
    AcmeAccountId: (value: string) => T;
    RootHierarchyType: (value: RootHierarchyType) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The certificate options a member operation can set: the Export and ValidationMethod options of the ACM
 * CertificateOptions type. The ACM certificate transparency logging preference is not included. For details, see
 * CertificateOptions in the AWS Certificate Manager API Reference.
 * @public
 */
export interface AcmCertificateOptions {
  /**
   * Whether the certificate can be exported. ACM decides whether this value can change. For details, see
   * CertificateOptions in the AWS Certificate Manager API Reference.
   * @public
   */
  Export?: AcmCertificateExport | undefined;

  /**
   * How ACM validates that the certificate's owner controls its domains.
   * @public
   */
  ValidationMethod?: AcmValidationMethod | undefined;
}

/**
 * <p>Contains detailed information about an ACME account.</p>
 * @public
 */
export interface AcmeAccount {
  /**
   * <p>The URL of the ACME account.</p>
   * @public
   */
  AccountUrl?: string | undefined;

  /**
   * <p>The thumbprint of the public key associated with the ACME account.</p>
   * @public
   */
  PublicKeyThumbprint?: string | undefined;

  /**
   * <p>The status of the ACME account.</p>
   * @public
   */
  Status?: AcmeAccountStatus | undefined;

  /**
   * <p>The time at which the ACME account was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the external account binding associated with this ACME account.</p>
   * @public
   */
  AcmeExternalAccountBindingArn?: string | undefined;

  /**
   * <p>The contact information for the ACME account.</p>
   * @public
   */
  Contacts?: string[] | undefined;
}

/**
 * <p>Contains summary information about an ACME account.</p>
 * @public
 */
export interface AcmeAccountSummary {
  /**
   * <p>The URL of the ACME account.</p>
   * @public
   */
  AccountUrl?: string | undefined;

  /**
   * <p>The thumbprint of the public key associated with the ACME account.</p>
   * @public
   */
  PublicKeyThumbprint?: string | undefined;

  /**
   * <p>The status of the ACME account.</p>
   * @public
   */
  Status?: AcmeAccountStatus | undefined;

  /**
   * <p>The time at which the ACME account was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the external account binding associated with this ACME account.</p>
   * @public
   */
  AcmeExternalAccountBindingArn?: string | undefined;

  /**
   * <p>The contact information for the ACME account.</p>
   * @public
   */
  Contacts?: string[] | undefined;
}

/**
 * <p>Contains details about a failure.</p>
 * @public
 */
export interface FailureDetails {
  /**
   * <p>The reason for the failure.</p>
   * @public
   */
  Reason?: AcmeDomainValidationFailureReason | undefined;

  /**
   * <p>A message describing the failure.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>Specifies the scope of domain validation.</p>
 * @public
 */
export interface DomainScope {
  /**
   * <p>Whether validation applies to the exact domain.</p>
   * @public
   */
  ExactDomain?: DomainScopeOption | undefined;

  /**
   * <p>Whether validation applies to subdomains.</p>
   * @public
   */
  Subdomains?: DomainScopeOption | undefined;

  /**
   * <p>Whether validation applies to wildcard domains.</p>
   * @public
   */
  Wildcards?: DomainScopeOption | undefined;
}

/**
 * <p>Contains a DNS record value that you can use to validate ownership or control of a domain. This is used by the <a>DescribeCertificate</a> action. </p>
 * @public
 */
export interface ResourceRecord {
  /**
   * <p>The name of the DNS record to create in your domain. This is supplied by ACM.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The type of DNS record. Currently this can be <code>CNAME</code>.</p>
   * @public
   */
  Type: RecordType | undefined;

  /**
   * <p>The value of the CNAME record to add to your DNS database. This is supplied by ACM.</p>
   * @public
   */
  Value: string | undefined;
}

/**
 * <p>DNS prevalidation details including the resource record for validation.</p>
 * @public
 */
export interface DnsPrevalidationDetails {
  /**
   * <p>The scope of domains covered by this prevalidation.</p>
   * @public
   */
  DomainScope?: DomainScope | undefined;

  /**
   * <p>The Route 53 hosted zone ID for DNS validation.</p>
   * @public
   */
  HostedZoneId?: string | undefined;

  /**
   * <p>The DNS resource record to create for domain validation.</p>
   * @public
   */
  ResourceRecord?: ResourceRecord | undefined;
}

/**
 * <p>Contains details about the prevalidation configuration.</p>
 * @public
 */
export type PrevalidationDetails =
  | PrevalidationDetails.DnsPrevalidationMember
  | PrevalidationDetails.$UnknownMember;

/**
 * @public
 */
export namespace PrevalidationDetails {
  /**
   * <p>DNS-based prevalidation details.</p>
   * @public
   */
  export interface DnsPrevalidationMember {
    DnsPrevalidation: DnsPrevalidationDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    DnsPrevalidation?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    DnsPrevalidation: (value: DnsPrevalidationDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Contains detailed information about an ACME domain validation.</p>
 * @public
 */
export interface AcmeDomainValidation {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME domain validation.</p>
   * @public
   */
  AcmeDomainValidationArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn?: string | undefined;

  /**
   * <p>The domain name being validated.</p>
   * @public
   */
  DomainName?: string | undefined;

  /**
   * <p>The type of prevalidation used.</p>
   * @public
   */
  PrevalidationType?: PrevalidationType | undefined;

  /**
   * <p>Details about the prevalidation configuration.</p>
   * @public
   */
  PrevalidationDetails?: PrevalidationDetails | undefined;

  /**
   * <p>The status of the domain validation.</p>
   * @public
   */
  Status?: AcmeDomainValidationStatus | undefined;

  /**
   * <p>Details about the failure, if the validation failed.</p>
   * @public
   */
  FailureDetails?: FailureDetails | undefined;

  /**
   * <p>The time at which the domain validation was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The time at which the domain validation was last updated.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * <p>Contains summary information about an ACME domain validation.</p>
 * @public
 */
export interface AcmeDomainValidationSummary {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME domain validation.</p>
   * @public
   */
  AcmeDomainValidationArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn?: string | undefined;

  /**
   * <p>The domain name being validated.</p>
   * @public
   */
  DomainName?: string | undefined;

  /**
   * <p>The type of prevalidation used.</p>
   * @public
   */
  PrevalidationType?: PrevalidationType | undefined;

  /**
   * <p>Details about the prevalidation configuration.</p>
   * @public
   */
  PrevalidationDetails?: PrevalidationDetails | undefined;

  /**
   * <p>The status of the domain validation.</p>
   * @public
   */
  Status?: AcmeDomainValidationStatus | undefined;

  /**
   * <p>Details about the failure, if the validation failed.</p>
   * @public
   */
  FailureDetails?: FailureDetails | undefined;

  /**
   * <p>The time at which the domain validation was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The time at which the domain validation was last updated.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * <p>Configuration for a public certificate authority.</p>
 * @public
 */
export interface PublicCertificateAuthority {
  /**
   * <p>The key algorithms allowed for certificates issued by this certificate authority.</p>
   * @public
   */
  AllowedKeyAlgorithms?: PublicKeyAlgorithm[] | undefined;
}

/**
 * <p>Defines the certificate authority to use for an ACME endpoint.</p>
 * @public
 */
export type CertificateAuthority =
  | CertificateAuthority.PublicCertificateAuthorityMember
  | CertificateAuthority.$UnknownMember;

/**
 * @public
 */
export namespace CertificateAuthority {
  /**
   * <p>Configuration for using a public certificate authority.</p>
   * @public
   */
  export interface PublicCertificateAuthorityMember {
    PublicCertificateAuthority: PublicCertificateAuthority;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    PublicCertificateAuthority?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    PublicCertificateAuthority: (value: PublicCertificateAuthority) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A key-value pair that identifies or specifies metadata about an ACM resource.</p>
 * @public
 */
export interface Tag {
  /**
   * <p>The key of the tag.</p>
   * @public
   */
  Key: string | undefined;

  /**
   * <p>The value of the tag.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * <p>Contains detailed information about an ACME endpoint.</p>
 * @public
 */
export interface AcmeEndpoint {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn?: string | undefined;

  /**
   * <p>The URL of the ACME endpoint.</p>
   * @public
   */
  EndpointUrl?: string | undefined;

  /**
   * <p>The status of the ACME endpoint.</p>
   * @public
   */
  Status?: AcmeEndpointStatus | undefined;

  /**
   * <p>The reason the ACME endpoint failed, if applicable.</p>
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * <p>The authorization behavior of the ACME endpoint.</p>
   * @public
   */
  AuthorizationBehavior?: AcmeAuthorizationBehavior | undefined;

  /**
   * <p>Whether ACME clients must provide contact information during account registration.</p>
   * @public
   */
  Contact?: AcmeContact | undefined;

  /**
   * <p>The certificate authority configuration for the ACME endpoint.</p>
   * @public
   */
  CertificateAuthority?: CertificateAuthority | undefined;

  /**
   * <p>Tags applied to certificates issued through this ACME endpoint.</p>
   * @public
   */
  CertificateTags?: Tag[] | undefined;

  /**
   * <p>The time at which the ACME endpoint was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The time at which the ACME endpoint was last updated.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * <p>Contains summary information about an ACME endpoint.</p>
 * @public
 */
export interface AcmeEndpointSummary {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn?: string | undefined;

  /**
   * <p>The URL of the ACME endpoint.</p>
   * @public
   */
  EndpointUrl?: string | undefined;

  /**
   * <p>The status of the ACME endpoint.</p>
   * @public
   */
  Status?: AcmeEndpointStatus | undefined;

  /**
   * <p>The reason the ACME endpoint failed, if applicable.</p>
   * @public
   */
  FailureReason?: string | undefined;

  /**
   * <p>The authorization behavior of the ACME endpoint.</p>
   * @public
   */
  AuthorizationBehavior?: AcmeAuthorizationBehavior | undefined;

  /**
   * <p>Whether ACME clients must provide contact information during account registration.</p>
   * @public
   */
  Contact?: AcmeContact | undefined;

  /**
   * <p>The certificate authority configuration for the ACME endpoint.</p>
   * @public
   */
  CertificateAuthority?: CertificateAuthority | undefined;

  /**
   * <p>Tags applied to certificates issued through this ACME endpoint.</p>
   * @public
   */
  CertificateTags?: Tag[] | undefined;

  /**
   * <p>The time at which the ACME endpoint was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The time at which the ACME endpoint was last updated.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * <p>Contains detailed information about an ACME external account binding.</p>
 * @public
 */
export interface AcmeExternalAccountBinding {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME external account binding.</p>
   * @public
   */
  AcmeExternalAccountBindingArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role associated with the external account binding.</p>
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * <p>The time at which the external account binding expires.</p>
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * <p>The time at which the external account binding was revoked.</p>
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * <p>The time at which the external account binding was last used.</p>
   * @public
   */
  LastUsedAt?: Date | undefined;

  /**
   * <p>The time at which the external account binding was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The time at which the external account binding was last updated.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * <p>Contains summary information about an ACME external account binding.</p>
 * @public
 */
export interface AcmeExternalAccountBindingSummary {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME external account binding.</p>
   * @public
   */
  AcmeExternalAccountBindingArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role associated with the external account binding.</p>
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * <p>The time at which the external account binding expires.</p>
   * @public
   */
  ExpiresAt?: Date | undefined;

  /**
   * <p>The time at which the external account binding was revoked.</p>
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * <p>The time at which the external account binding was last used.</p>
   * @public
   */
  LastUsedAt?: Date | undefined;

  /**
   * <p>The time at which the external account binding was created.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The time at which the external account binding was last updated.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * ACM Options: the certificate's export and validation options.
 * @public
 */
export interface AcmMetadataCertificateOptions {
  /**
   * ACM Export: whether the certificate can be exported.
   * @public
   */
  Export?: AcmMetadataCertificateExport | undefined;

  /**
   * ACM ValidationMethod: how domain ownership is validated.
   * @public
   */
  ValidationMethod?: AcmMetadataValidationMethod | undefined;
}

/**
 * ACM RenewalSummary, without its domain validation details.
 * @public
 */
export interface AcmRenewalSummary {
  /**
   * ACM RenewalStatus: where the renewal is.
   * @public
   */
  RenewalStatus: AcmRenewalStatus | undefined;

  /**
   * ACM RenewalStatusReason: why the renewal failed. Present only when ACM reports one.
   * @public
   */
  RenewalStatusReason?: AcmFailureReason | undefined;

  /**
   * ACM UpdatedAt: when the renewal status last changed, as ACM reports it. This is the time ACM reports, not when
   * the inventory read it.
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * ACM UpdateSummary, without its domain validation details.
 * @public
 */
export interface AcmUpdateSummary {
  /**
   * ACM Status: where the update is.
   * @public
   */
  Status?: AcmUpdateStatus | undefined;

  /**
   * ACM Type: what the update changes.
   * @public
   */
  Type?: AcmUpdateType | undefined;

  /**
   * ACM RequestedAt: when the update was requested.
   * @public
   */
  RequestedAt?: Date | undefined;

  /**
   * ACM UpdatedAt: when the update's status last changed, as ACM reports it. This is the time ACM reports, not when
   * the inventory read it.
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * What DescribeCertificate in AWS Certificate Manager (ACM) reported for an ACM certificate when the inventory read
 * it. Members keep the names ACM uses in CertificateDetail. A member is absent when ACM did not report it in that
 * read.
 *
 * Three members are named UpdatedAt. This structure's UpdatedAt is when the inventory read it.
 * RenewalSummary.UpdatedAt and UpdateSummary.UpdatedAt are the times ACM reports for the renewal and the update.
 * @public
 */
export interface AcmMetadataCertificate {
  /**
   * When the inventory last read this from ACM, in UTC. This is the inventory's time, not a time ACM reports. The
   * UpdatedAt members of RenewalSummary and UpdateSummary are times ACM reports.
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * ACM DomainName: the certificate's primary domain name.
   * @public
   */
  DomainName?: string | undefined;

  /**
   * ACM Serial: the serial number of the certificate the ACM certificate holds.
   * @public
   */
  Serial?: string | undefined;

  /**
   * ACM NotAfter: the end of the validity period of the certificate the ACM certificate holds.
   * @public
   */
  NotAfter?: Date | undefined;

  /**
   * ACM Status: where the certificate is in its lifecycle. Some values might never appear here, because the
   * inventory records only the certificates it tracks.
   * @public
   */
  Status?: AcmCertificateStatus | undefined;

  /**
   * ACM Type: how ACM holds the certificate.
   * @public
   */
  Type?: AcmCertificateType | undefined;

  /**
   * The number of AWS resources in the InUseBy list in ACM for this certificate, when the inventory last read it
   * (see UpdatedAt). For the resources the inventory observed, use ListInventoryUsages. The two can differ.
   * @public
   */
  InUseByCount?: number | undefined;

  /**
   * ACM RenewalEligibility: whether ACM can renew the certificate.
   * @public
   */
  RenewalEligibility?: AcmRenewalEligibility | undefined;

  /**
   * ACM RenewalSummary, without its domain validation details. Present only when ACM reports a renewal.
   * @public
   */
  RenewalSummary?: AcmRenewalSummary | undefined;

  /**
   * ACM Options: the export and validation options.
   * @public
   */
  Options?: AcmMetadataCertificateOptions | undefined;

  /**
   * ACM UpdateSummary, without its domain validation details. It is the last requested change to the certificate,
   * such as a new validation method. Present only when ACM reports one.
   * @public
   */
  UpdateSummary?: AcmUpdateSummary | undefined;

  /**
   * ACM CertificateKeyPairOrigin: where the certificate's key pair came from.
   * @public
   */
  CertificateKeyPairOrigin?: AcmCertificateKeyPairOrigin | undefined;

  /**
   * ACM ManagedBy: the service that manages the certificate. Absent when no service manages it.
   * @public
   */
  ManagedBy?: AcmCertificateManagedBy | undefined;

  /**
   * ACM CreatedAt: when the certificate was requested from ACM. Absent when ACM did not return it.
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * ACM IssuedAt: when ACM issued the certificate. Present only when Type is AMAZON_ISSUED.
   * @public
   */
  IssuedAt?: Date | undefined;

  /**
   * ACM ImportedAt: when the certificate was imported. Present only when Type is IMPORTED.
   * @public
   */
  ImportedAt?: Date | undefined;

  /**
   * ACM RevokedAt: when the certificate was revoked. Present only when Status is REVOKED.
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * ACM RevocationReason. Present only when Status is REVOKED.
   * @public
   */
  RevocationReason?: AcmMetadataRevocationReason | undefined;

  /**
   * ACM CertificateAuthorityArn: the AWS Private Certificate Authority (AWS Private CA) certificate authority that
   * issued the certificate. Present only when Type is PRIVATE.
   * @public
   */
  CertificateAuthorityArn?: string | undefined;

  /**
   * The ACME endpoint ARN the certificate was issued through, when ACM issued it through ACME. Absent otherwise.
   * @public
   */
  AcmeEndpointArn?: string | undefined;

  /**
   * The ACME account that requested the certificate, when ACM issued it through ACME. Absent otherwise.
   * @public
   */
  AcmeAccountId?: string | undefined;
}

/**
 * @public
 */
export interface AddTagsToCertificateRequest {
  /**
   * <p>String that contains the ARN of the ACM certificate to which the tag is to be applied. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * <p>The key-value pair that defines the tag. The tag value is optional.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * <p>A description of why a request was throttled.</p>
 * @public
 */
export interface ThrottlingReason {
  /**
   * <p>A description of why a request was throttled.</p>
   * @public
   */
  reason?: string | undefined;

  /**
   * <p>The resource that causes the request to be throttled.</p>
   * @public
   */
  resource?: string | undefined;
}

/**
 * What a provider reported about a certificate it keeps renewed.
 * @public
 */
export interface AgentAutomationDetail {
  /**
   * The ACM certificate ARN the provider keeps renewed.
   * @public
   */
  CertificateArn: string | undefined;
}

/**
 * What a provider's discovery scan observed about a served certificate.
 * @public
 */
export interface AgentDiscoveryDetail {
  /**
   * The TCP or UDP port the certificate was observed on.
   * @public
   */
  Port: number | undefined;

  /**
   * The Server Name Indication (SNI) server name the certificate was served for, when the provider reported one.
   * @public
   */
  ServerName?: string | undefined;
}

/**
 * Detail about a usage that a provider reported. Exactly one member is set.
 * @public
 */
export type AgentUsageDetail =
  | AgentUsageDetail.AutomationMember
  | AgentUsageDetail.DiscoveryMember
  | AgentUsageDetail.$UnknownMember;

/**
 * @public
 */
export namespace AgentUsageDetail {
  /**
   * A usage the provider observed while it scanned a host for served certificates.
   * @public
   */
  export interface DiscoveryMember {
    Discovery: AgentDiscoveryDetail;
    Automation?: never;
    $unknown?: never;
  }

  /**
   * A usage the provider reported while it renewed one configured certificate.
   * @public
   */
  export interface AutomationMember {
    Discovery?: never;
    Automation: AgentAutomationDetail;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Discovery?: never;
    Automation?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Discovery: (value: AgentDiscoveryDetail) => T;
    Automation: (value: AgentAutomationDetail) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Contains information for HTTP-based domain validation of certificates requested through Amazon CloudFront and issued by ACM. This field exists only when the certificate type is <code>AMAZON_ISSUED</code> and the validation method is <code>HTTP</code>.</p>
 * @public
 */
export interface HttpRedirect {
  /**
   * <p>The URL including the domain to be validated. The certificate authority sends <code>GET</code> requests here during validation.</p>
   * @public
   */
  RedirectFrom?: string | undefined;

  /**
   * <p>The URL hosting the validation token. <code>RedirectFrom</code> must return this content or redirect here.</p>
   * @public
   */
  RedirectTo?: string | undefined;
}

/**
 * <p>Contains information about the validation of each domain name in the certificate.</p>
 * @public
 */
export interface DomainValidation {
  /**
   * <p>A fully qualified domain name (FQDN) in the certificate. For example, <code>www.example.com</code> or <code>example.com</code>. </p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>A list of email addresses that ACM used to send domain validation emails.</p>
   * @public
   */
  ValidationEmails?: string[] | undefined;

  /**
   * <p>The domain name that ACM used to send domain validation emails.</p>
   * @public
   */
  ValidationDomain?: string | undefined;

  /**
   * <p>The validation status of the domain name. This can be one of the following values:</p> <ul> <li> <p> <code>PENDING_VALIDATION</code> </p> </li> <li> <p> <code/>SUCCESS</p> </li> <li> <p> <code/>FAILED</p> </li> </ul>
   * @public
   */
  ValidationStatus?: DomainStatus | undefined;

  /**
   * <p>Contains the CNAME record that you add to your DNS database for domain validation. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-dns.html">Use DNS to Validate Domain Ownership</a>.</p> <note> <p>The CNAME information that you need does not include the name of your domain. If you include your domain name in the DNS database CNAME record, validation fails. For example, if the name is <code>_a79865eb4cd1a6ab990a45779b4e0b96.yourdomain.com</code>, only <code>_a79865eb4cd1a6ab990a45779b4e0b96</code> must be used.</p> </note>
   * @public
   */
  ResourceRecord?: ResourceRecord | undefined;

  /**
   * <p>Contains information for HTTP-based domain validation of certificates requested through Amazon CloudFront and issued by ACM. This field exists only when the certificate type is <code>AMAZON_ISSUED</code> and the validation method is <code>HTTP</code>.</p>
   * @public
   */
  HttpRedirect?: HttpRedirect | undefined;

  /**
   * <p>Specifies the domain validation method.</p>
   * @public
   */
  ValidationMethod?: ValidationMethod | undefined;
}

/**
 * <p>The Extended Key Usage X.509 v3 extension defines one or more purposes for which the public key can be used. This is in addition to or in place of the basic purposes specified by the Key Usage extension. </p>
 * @public
 */
export interface ExtendedKeyUsage {
  /**
   * <p>The name of an Extended Key Usage value.</p>
   * @public
   */
  Name?: ExtendedKeyUsageName | undefined;

  /**
   * <p>An object identifier (OID) for the extension value. OIDs are strings of numbers separated by periods. The following OIDs are defined in RFC 3280 and RFC 5280. </p> <ul> <li> <p> <code>1.3.6.1.5.5.7.3.1 (TLS_WEB_SERVER_AUTHENTICATION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.2 (TLS_WEB_CLIENT_AUTHENTICATION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.3 (CODE_SIGNING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.4 (EMAIL_PROTECTION)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.8 (TIME_STAMPING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.9 (OCSP_SIGNING)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.5 (IPSEC_END_SYSTEM)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.6 (IPSEC_TUNNEL)</code> </p> </li> <li> <p> <code>1.3.6.1.5.5.7.3.7 (IPSEC_USER)</code> </p> </li> </ul>
   * @public
   */
  OID?: string | undefined;
}

/**
 * <p>The Key Usage X.509 v3 extension defines the purpose of the public key contained in the certificate.</p>
 * @public
 */
export interface KeyUsage {
  /**
   * <p>A string value that contains a Key Usage extension name.</p>
   * @public
   */
  Name?: KeyUsageName | undefined;
}

/**
 * <p>Structure that contains options for your certificate. You can use this structure to change the domain validation method or specify whether to export your certificate.</p> <p>ACM records all public certificates other than Amazon N2 certificates in a certificate transparency log. For general information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html#concept-transparency">Certificate Transparency Logging</a>.</p> <p>You can export public ACM certificates to use with Amazon Web Services services as well as outside Amazon Web Services Cloud. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-exportable-certificates.html">Certificate Manager exportable public certificate</a>.</p>
 * @public
 */
export interface CertificateOptions {
  /**
   * <p>This parameter has been deprecated. Certificate transparency logging opt-out is no longer available. ACM records all public certificates other than Amazon N2 certificates in a certificate transparency log.</p>
   *
   * @deprecated (since 12th June 2026) Certificate transparency logging opt-out is no longer available.
   * @public
   */
  CertificateTransparencyLoggingPreference?: CertificateTransparencyLoggingPreference | undefined;

  /**
   * <p>You can opt in to allow the export of your certificates by specifying <code>ENABLED</code>. You cannot update the value of <code>Export</code> after the the certificate is created.</p>
   * @public
   */
  Export?: CertificateExport | undefined;

  /**
   * <p>The domain validation method for the certificate. To migrate from email to DNS validation, specify <code>DNS</code>.</p>
   * @public
   */
  ValidationMethod?: ValidationMethod | undefined;
}

/**
 * <p>Contains information about the status of ACM's <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for the certificate. This structure exists only when the certificate type is <code>AMAZON_ISSUED</code>.</p>
 * @public
 */
export interface RenewalSummary {
  /**
   * <p>The status of ACM's <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> of the certificate.</p>
   * @public
   */
  RenewalStatus: RenewalStatus | undefined;

  /**
   * <p>Contains information about the validation of each domain name in the certificate, as it pertains to ACM's <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a>. This is different from the initial validation that occurs as a result of the <a>RequestCertificate</a> request. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>.</p>
   * @public
   */
  DomainValidationOptions: DomainValidation[] | undefined;

  /**
   * <p>The reason that a renewal request was unsuccessful.</p>
   * @public
   */
  RenewalStatusReason?: FailureReason | undefined;

  /**
   * <p>The time at which the renewal summary was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * <p>Contains information about a domain validation method migration, including the previous validation method and the target validation method.</p>
 * @public
 */
export interface DomainValidationMethodUpdateSummary {
  /**
   * <p>The validation method that the certificate was using before the update.</p>
   * @public
   */
  From?: ValidationMethod | undefined;

  /**
   * <p>The target validation method for the update.</p>
   * @public
   */
  To?: ValidationMethod | undefined;
}

/**
 * <p>Contains information about the most recent certificate update, such as a domain validation method migration. This structure is returned as part of the <a>CertificateDetail</a> response from <a>DescribeCertificate</a>.</p>
 * @public
 */
export interface UpdateSummary {
  /**
   * <p>The status of the certificate update. The following are valid values:</p> <ul> <li> <p> <code>PENDING_DOMAIN_VALIDATION</code> – The certificate update is waiting for domain ownership validation to complete.</p> </li> <li> <p> <code>SUCCESS</code> – The certificate was updated successfully.</p> </li> <li> <p> <code>FAILED</code> – The certificate update failed.</p> </li> </ul>
   * @public
   */
  Status?: UpdateStatus | undefined;

  /**
   * <p>The type of update that was requested for the certificate. The following are valid values:</p> <ul> <li> <p> <code>DOMAIN_VALIDATION_METHOD</code> – The update changes the domain validation method for the certificate.</p> </li> </ul>
   * @public
   */
  Type?: UpdateType | undefined;

  /**
   * <p>Contains information about a domain validation method migration, including the previous and target validation methods.</p>
   * @public
   */
  DomainValidationMethodUpdateSummary?: DomainValidationMethodUpdateSummary | undefined;

  /**
   * <p>The time at which the certificate update was requested.</p>
   * @public
   */
  RequestedAt?: Date | undefined;

  /**
   * <p>The time at which the certificate update status was last changed.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;
}

/**
 * <p>Contains metadata about an ACM certificate. This structure is returned in the response to a <a>DescribeCertificate</a> request. </p>
 * @public
 */
export interface CertificateDetail {
  /**
   * <p>The Amazon Resource Name (ARN) of the certificate. For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  CertificateArn?: string | undefined;

  /**
   * <p>The fully qualified domain name for the certificate, such as www.example.com or example.com.</p>
   * @public
   */
  DomainName?: string | undefined;

  /**
   * <p>One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate. The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website. </p>
   * @public
   */
  SubjectAlternativeNames?: string[] | undefined;

  /**
   * <p>Identifies the Amazon Web Services service that manages the certificate issued by ACM.</p>
   * @public
   */
  ManagedBy?: CertificateManagedBy | undefined;

  /**
   * <p>Contains information about the initial validation of each domain name that occurs as a result of the <a>RequestCertificate</a> request. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>. </p>
   * @public
   */
  DomainValidationOptions?: DomainValidation[] | undefined;

  /**
   * <p>The serial number of the certificate.</p>
   * @public
   */
  Serial?: string | undefined;

  /**
   * <p>The name of the entity that is associated with the public key contained in the certificate.</p>
   * @public
   */
  Subject?: string | undefined;

  /**
   * <p>The name of the certificate authority that issued and signed the certificate.</p>
   * @public
   */
  Issuer?: string | undefined;

  /**
   * <p>The time at which the certificate was requested.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The time at which the certificate was issued. This value exists only when the certificate type is <code>AMAZON_ISSUED</code>. </p>
   * @public
   */
  IssuedAt?: Date | undefined;

  /**
   * <p>The date and time when the certificate was imported. This value exists only when the certificate type is <code>IMPORTED</code>. </p>
   * @public
   */
  ImportedAt?: Date | undefined;

  /**
   * <p>The status of the certificate.</p> <p>A certificate enters status PENDING_VALIDATION upon being requested, unless it fails for any of the reasons given in the troubleshooting topic <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-failed.html">Certificate request fails</a>. ACM makes repeated attempts to validate a certificate for 72 hours and then times out. If a certificate shows status FAILED or VALIDATION_TIMED_OUT, delete the request, correct the issue with <a href="https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-validation.html">Email validation</a>, and try again. If validation succeeds, the certificate enters status ISSUED. </p>
   * @public
   */
  Status?: CertificateStatus | undefined;

  /**
   * <p>The time at which the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. </p>
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * <p>The reason the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. </p>
   * @public
   */
  RevocationReason?: RevocationReason | undefined;

  /**
   * <p>The time before which the certificate is not valid.</p>
   * @public
   */
  NotBefore?: Date | undefined;

  /**
   * <p>The time after which the certificate is not valid.</p>
   * @public
   */
  NotAfter?: Date | undefined;

  /**
   * <p>The algorithm that was used to generate the public-private key pair.</p>
   * @public
   */
  KeyAlgorithm?: KeyAlgorithm | undefined;

  /**
   * <p>The algorithm that was used to sign the certificate.</p>
   * @public
   */
  SignatureAlgorithm?: string | undefined;

  /**
   * <p>A list of ARNs for the Amazon Web Services resources that are using the certificate. A certificate can be used by multiple Amazon Web Services resources. </p>
   * @public
   */
  InUseBy?: string[] | undefined;

  /**
   * <p>The reason the certificate request failed. This value exists only when the certificate status is <code>FAILED</code>. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting.html#troubleshooting-failed">Certificate Request Failed</a> in the <i>Certificate Manager User Guide</i>. </p>
   * @public
   */
  FailureReason?: FailureReason | undefined;

  /**
   * <p>The source of the certificate. For certificates provided by ACM, this value is <code>AMAZON_ISSUED</code>. For certificates that you imported with <a>ImportCertificate</a>, this value is <code>IMPORTED</code>. ACM does not provide <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for imported certificates. For more information about the differences between certificates that you import and those that ACM provides, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing Certificates</a> in the <i>Certificate Manager User Guide</i>. </p>
   * @public
   */
  Type?: CertificateType | undefined;

  /**
   * <p>Contains information about the status of ACM's <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for the certificate. This field exists only when the certificate type is <code>AMAZON_ISSUED</code>.</p>
   * @public
   */
  RenewalSummary?: RenewalSummary | undefined;

  /**
   * <p>A list of Key Usage X.509 v3 extension objects. Each object is a string value that identifies the purpose of the public key contained in the certificate. Possible extension values include DIGITAL_SIGNATURE, KEY_ENCHIPHERMENT, NON_REPUDIATION, and more.</p>
   * @public
   */
  KeyUsages?: KeyUsage[] | undefined;

  /**
   * <p>Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID). </p>
   * @public
   */
  ExtendedKeyUsages?: ExtendedKeyUsage[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the private certificate authority (CA) that issued the certificate. This has the following format: </p> <p> <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> </p>
   * @public
   */
  CertificateAuthorityArn?: string | undefined;

  /**
   * <p>Specifies whether the certificate is eligible for renewal. At this time, only exported private certificates can be renewed with the <a>RenewCertificate</a> command.</p>
   * @public
   */
  RenewalEligibility?: RenewalEligibility | undefined;

  /**
   * <p>Contains the certificate options. Certificate transparency logging opt-out is no longer available. ACM records all public certificates other than Amazon N2 certificates in a certificate transparency log.</p>
   * @public
   */
  Options?: CertificateOptions | undefined;

  /**
   * <p>Contains information about the most recent update to the certificate. This field exists only when the certificate type is <code>AMAZON_ISSUED</code> and a certificate update has been requested.</p>
   * @public
   */
  UpdateSummary?: UpdateSummary | undefined;

  /**
   * <p>The origin of the certificate's key pair.</p>
   * @public
   */
  CertificateKeyPairOrigin?: CertificateKeyPairOrigin | undefined;

  /**
   * <p>The ARN of the ACME endpoint used to issue the certificate.</p>
   * @public
   */
  AcmeEndpointArn?: string | undefined;

  /**
   * <p>The ACME account identifier associated with the certificate.</p>
   * @public
   */
  AcmeAccountId?: string | undefined;

  /**
   * <p>The Extended Key Usage profile of the certificate. This value exists only for Amazon N2 certificates. If <code>CertificateUsage</code> was omitted from the request, this value is <code>CLIENT_AND_SERVER_AUTH</code>.</p>
   * @public
   */
  CertificateUsage?: CertificateUsage | undefined;

  /**
   * <p>The root hierarchy from which the certificate was issued. This value exists only for Amazon N2 certificates, which have a <code>Type</code> of <code>AMAZON_ISSUED</code>.</p>
   * @public
   */
  RootHierarchyType?: RootHierarchyType | undefined;
}

/**
 * <p>Specifies a time range for filtering certificates.</p>
 * @public
 */
export interface TimestampRange {
  /**
   * <p>The start of the time range. This value is inclusive.</p>
   * @public
   */
  Start?: Date | undefined;

  /**
   * <p>The end of the time range. This value is inclusive.</p>
   * @public
   */
  End?: Date | undefined;
}

/**
 * <p>Filters certificates by common name.</p>
 * @public
 */
export interface CommonNameFilter {
  /**
   * <p>The value to match against.</p>
   * @public
   */
  Value: string | undefined;

  /**
   * <p>The comparison operator to use.</p>
   * @public
   */
  ComparisonOperator: ComparisonOperator | undefined;
}

/**
 * <p>Filters certificates by subject attributes.</p>
 * @public
 */
export type SubjectFilter =
  | SubjectFilter.CommonNameMember
  | SubjectFilter.$UnknownMember;

/**
 * @public
 */
export namespace SubjectFilter {
  /**
   * <p>Filter by common name in the subject.</p>
   * @public
   */
  export interface CommonNameMember {
    CommonName: CommonNameFilter;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    CommonName?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    CommonName: (value: CommonNameFilter) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Filters certificates by DNS name.</p>
 * @public
 */
export interface DnsNameFilter {
  /**
   * <p>The DNS name value to match against.</p>
   * @public
   */
  Value: string | undefined;

  /**
   * <p>The comparison operator to use.</p>
   * @public
   */
  ComparisonOperator: ComparisonOperator | undefined;
}

/**
 * <p>Filters certificates by subject alternative name attributes.</p>
 * @public
 */
export type SubjectAlternativeNameFilter =
  | SubjectAlternativeNameFilter.DnsNameMember
  | SubjectAlternativeNameFilter.$UnknownMember;

/**
 * @public
 */
export namespace SubjectAlternativeNameFilter {
  /**
   * <p>Filter by DNS name in subject alternative names.</p>
   * @public
   */
  export interface DnsNameMember {
    DnsName: DnsNameFilter;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    DnsName?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    DnsName: (value: DnsNameFilter) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Filters certificates by X.509 attributes.</p>
 * @public
 */
export type X509AttributeFilter =
  | X509AttributeFilter.ExtendedKeyUsageMember
  | X509AttributeFilter.KeyAlgorithmMember
  | X509AttributeFilter.KeyUsageMember
  | X509AttributeFilter.NotAfterMember
  | X509AttributeFilter.NotBeforeMember
  | X509AttributeFilter.SerialNumberMember
  | X509AttributeFilter.SubjectMember
  | X509AttributeFilter.SubjectAlternativeNameMember
  | X509AttributeFilter.$UnknownMember;

/**
 * @public
 */
export namespace X509AttributeFilter {
  /**
   * <p>Filter by certificate subject.</p>
   * @public
   */
  export interface SubjectMember {
    Subject: SubjectFilter;
    SubjectAlternativeName?: never;
    ExtendedKeyUsage?: never;
    KeyUsage?: never;
    KeyAlgorithm?: never;
    SerialNumber?: never;
    NotAfter?: never;
    NotBefore?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by subject alternative names.</p>
   * @public
   */
  export interface SubjectAlternativeNameMember {
    Subject?: never;
    SubjectAlternativeName: SubjectAlternativeNameFilter;
    ExtendedKeyUsage?: never;
    KeyUsage?: never;
    KeyAlgorithm?: never;
    SerialNumber?: never;
    NotAfter?: never;
    NotBefore?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by extended key usage.</p>
   * @public
   */
  export interface ExtendedKeyUsageMember {
    Subject?: never;
    SubjectAlternativeName?: never;
    ExtendedKeyUsage: ExtendedKeyUsageName;
    KeyUsage?: never;
    KeyAlgorithm?: never;
    SerialNumber?: never;
    NotAfter?: never;
    NotBefore?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by key usage.</p>
   * @public
   */
  export interface KeyUsageMember {
    Subject?: never;
    SubjectAlternativeName?: never;
    ExtendedKeyUsage?: never;
    KeyUsage: KeyUsageName;
    KeyAlgorithm?: never;
    SerialNumber?: never;
    NotAfter?: never;
    NotBefore?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by key algorithm.</p>
   * @public
   */
  export interface KeyAlgorithmMember {
    Subject?: never;
    SubjectAlternativeName?: never;
    ExtendedKeyUsage?: never;
    KeyUsage?: never;
    KeyAlgorithm: KeyAlgorithm;
    SerialNumber?: never;
    NotAfter?: never;
    NotBefore?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by serial number.</p>
   * @public
   */
  export interface SerialNumberMember {
    Subject?: never;
    SubjectAlternativeName?: never;
    ExtendedKeyUsage?: never;
    KeyUsage?: never;
    KeyAlgorithm?: never;
    SerialNumber: string;
    NotAfter?: never;
    NotBefore?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by certificate expiration date. The start date is inclusive.</p>
   * @public
   */
  export interface NotAfterMember {
    Subject?: never;
    SubjectAlternativeName?: never;
    ExtendedKeyUsage?: never;
    KeyUsage?: never;
    KeyAlgorithm?: never;
    SerialNumber?: never;
    NotAfter: TimestampRange;
    NotBefore?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by certificate validity start date. The start date is inclusive.</p>
   * @public
   */
  export interface NotBeforeMember {
    Subject?: never;
    SubjectAlternativeName?: never;
    ExtendedKeyUsage?: never;
    KeyUsage?: never;
    KeyAlgorithm?: never;
    SerialNumber?: never;
    NotAfter?: never;
    NotBefore: TimestampRange;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Subject?: never;
    SubjectAlternativeName?: never;
    ExtendedKeyUsage?: never;
    KeyUsage?: never;
    KeyAlgorithm?: never;
    SerialNumber?: never;
    NotAfter?: never;
    NotBefore?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Subject: (value: SubjectFilter) => T;
    SubjectAlternativeName: (value: SubjectAlternativeNameFilter) => T;
    ExtendedKeyUsage: (value: ExtendedKeyUsageName) => T;
    KeyUsage: (value: KeyUsageName) => T;
    KeyAlgorithm: (value: KeyAlgorithm) => T;
    SerialNumber: (value: string) => T;
    NotAfter: (value: TimestampRange) => T;
    NotBefore: (value: TimestampRange) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Defines a filter for searching certificates by ARN, X.509 attributes, or ACM metadata.</p>
 * @public
 */
export type CertificateFilter =
  | CertificateFilter.AcmCertificateMetadataFilterMember
  | CertificateFilter.CertificateArnMember
  | CertificateFilter.X509AttributeFilterMember
  | CertificateFilter.$UnknownMember;

/**
 * @public
 */
export namespace CertificateFilter {
  /**
   * <p>Filter by certificate ARN.</p>
   * @public
   */
  export interface CertificateArnMember {
    CertificateArn: string;
    X509AttributeFilter?: never;
    AcmCertificateMetadataFilter?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by X.509 certificate attributes.</p>
   * @public
   */
  export interface X509AttributeFilterMember {
    CertificateArn?: never;
    X509AttributeFilter: X509AttributeFilter;
    AcmCertificateMetadataFilter?: never;
    $unknown?: never;
  }

  /**
   * <p>Filter by ACM certificate metadata.</p>
   * @public
   */
  export interface AcmCertificateMetadataFilterMember {
    CertificateArn?: never;
    X509AttributeFilter?: never;
    AcmCertificateMetadataFilter: AcmCertificateMetadataFilter;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    CertificateArn?: never;
    X509AttributeFilter?: never;
    AcmCertificateMetadataFilter?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    CertificateArn: (value: string) => T;
    X509AttributeFilter: (value: X509AttributeFilter) => T;
    AcmCertificateMetadataFilter: (value: AcmCertificateMetadataFilter) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>DNS prevalidation options for domain validation.</p>
 * @public
 */
export interface DnsPrevalidationOptions {
  /**
   * <p>The scope of domains covered by this prevalidation.</p>
   * @public
   */
  DomainScope?: DomainScope | undefined;

  /**
   * <p>The Route 53 hosted zone ID for DNS validation.</p>
   * @public
   */
  HostedZoneId?: string | undefined;
}

/**
 * <p>Specifies prevalidation options for domain validation.</p>
 * @public
 */
export type PrevalidationOptions =
  | PrevalidationOptions.DnsPrevalidationMember
  | PrevalidationOptions.$UnknownMember;

/**
 * @public
 */
export namespace PrevalidationOptions {
  /**
   * <p>DNS-based prevalidation options.</p>
   * @public
   */
  export interface DnsPrevalidationMember {
    DnsPrevalidation: DnsPrevalidationOptions;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    DnsPrevalidation?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    DnsPrevalidation: (value: DnsPrevalidationOptions) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateAcmeDomainValidationRequest {
  /**
   * <p>A unique, case-sensitive identifier to ensure idempotency of the request.</p>
   * @public
   */
  IdempotencyToken?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn: string | undefined;

  /**
   * <p>The domain name to validate.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The prevalidation options for the domain.</p>
   * @public
   */
  PrevalidationOptions: PrevalidationOptions | undefined;

  /**
   * <p>One or more tags to associate with the domain validation.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateAcmeDomainValidationResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the created domain validation.</p>
   * @public
   */
  AcmeDomainValidationArn: string | undefined;
}

/**
 * @public
 */
export interface CreateAcmeEndpointRequest {
  /**
   * <p>A unique, case-sensitive identifier to ensure idempotency of the request.</p>
   * @public
   */
  IdempotencyToken?: string | undefined;

  /**
   * <p>The authorization behavior for the ACME endpoint.</p>
   * @public
   */
  AuthorizationBehavior: AcmeAuthorizationBehavior | undefined;

  /**
   * <p>Specifies whether ACME clients must provide contact information during account registration.</p>
   * @public
   */
  Contact?: AcmeContact | undefined;

  /**
   * <p>The type of certificate authority to use for issuing certificates through this ACME endpoint.</p>
   * @public
   */
  CertificateAuthority: CertificateAuthority | undefined;

  /**
   * <p>One or more tags to associate with the ACME endpoint.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Tags to apply to certificates issued through this ACME endpoint.</p>
   * @public
   */
  CertificateTags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateAcmeEndpointResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the created ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn?: string | undefined;
}

/**
 * <p>Specifies an expiration configuration.</p>
 * @public
 */
export interface Expiration {
  /**
   * <p>The numeric value of the expiration.</p>
   * @public
   */
  Value: number | undefined;

  /**
   * <p>The time unit for the expiration value.</p>
   * @public
   */
  Type: TimeType | undefined;
}

/**
 * @public
 */
export interface CreateAcmeExternalAccountBindingRequest {
  /**
   * <p>A unique, case-sensitive identifier to ensure idempotency of the request.</p>
   * @public
   */
  IdempotencyToken?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role to associate with the external account binding.</p>
   * @public
   */
  RoleArn: string | undefined;

  /**
   * <p>The expiration configuration for the external account binding.</p>
   * @public
   */
  Expiration?: Expiration | undefined;

  /**
   * <p>One or more tags to associate with the external account binding.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateAcmeExternalAccountBindingResponse {
  /**
   * <p>The created external account binding.</p>
   * @public
   */
  ExternalAccountBinding?: AcmeExternalAccountBinding | undefined;
}

/**
 * @public
 */
export interface DeleteAcmeDomainValidationRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME domain validation to delete.</p>
   * @public
   */
  AcmeDomainValidationArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteAcmeEndpointRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint to delete.</p>
   * @public
   */
  AcmeEndpointArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteAcmeExternalAccountBindingRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME external account binding to delete.</p>
   * @public
   */
  AcmeExternalAccountBindingArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteCertificateRequest {
  /**
   * <p>String that contains the ARN of the ACM certificate to be deleted. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>
   * @public
   */
  CertificateArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteMemberCertificateInput {
  /**
   * The ARN of the certificate to delete.
   * @public
   */
  CertificateArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteMemberCertificateOutput {}

/**
 * @public
 */
export interface DeleteMemberCertificateAuthorityInput {
  /**
   * The ARN of the certificate authority to delete.
   * @public
   */
  CertificateAuthorityArn: string | undefined;

  /**
   * How many days the deleted certificate authority can be restored, 7 to 30. If you omit it, AWS Private
   * Certificate Authority (AWS Private CA) applies its default; see DeleteCertificateAuthority in the AWS Private CA
   * API Reference.
   * @public
   */
  PermanentDeletionTimeInDays?: number | undefined;
}

/**
 * @public
 */
export interface DeleteMemberCertificateAuthorityOutput {}

/**
 * @public
 */
export interface DescribeAcmeAccountRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn: string | undefined;

  /**
   * <p>The URL of the ACME account.</p>
   * @public
   */
  AccountUrl: string | undefined;
}

/**
 * @public
 */
export interface DescribeAcmeAccountResponse {
  /**
   * <p>The ACME account details.</p>
   * @public
   */
  AcmeAccount?: AcmeAccount | undefined;
}

/**
 * @public
 */
export interface DescribeAcmeDomainValidationRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME domain validation.</p>
   * @public
   */
  AcmeDomainValidationArn: string | undefined;
}

/**
 * @public
 */
export interface DescribeAcmeDomainValidationResponse {
  /**
   * <p>The ACME domain validation details.</p>
   * @public
   */
  AcmeDomainValidation?: AcmeDomainValidation | undefined;
}

/**
 * @public
 */
export interface DescribeAcmeEndpointRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn: string | undefined;
}

/**
 * @public
 */
export interface DescribeAcmeEndpointResponse {
  /**
   * <p>The ACME endpoint details.</p>
   * @public
   */
  AcmeEndpoint?: AcmeEndpoint | undefined;
}

/**
 * @public
 */
export interface DescribeAcmeExternalAccountBindingRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME external account binding.</p>
   * @public
   */
  AcmeExternalAccountBindingArn: string | undefined;
}

/**
 * @public
 */
export interface DescribeAcmeExternalAccountBindingResponse {
  /**
   * <p>The external account binding details.</p>
   * @public
   */
  ExternalAccountBinding?: AcmeExternalAccountBinding | undefined;
}

/**
 * @public
 */
export interface DescribeCertificateRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACM certificate. The ARN must have the following form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>
   * @public
   */
  CertificateArn: string | undefined;
}

/**
 * @public
 */
export interface DescribeCertificateResponse {
  /**
   * <p>Metadata about an ACM certificate.</p>
   * @public
   */
  Certificate?: CertificateDetail | undefined;
}

/**
 * @public
 */
export interface ExportCertificateRequest {
  /**
   * <p>An Amazon Resource Name (ARN) of the issued certificate. This must be of the form:</p> <p> <code>arn:aws:acm:region:account:certificate/12345678-1234-1234-1234-123456789012</code> </p>
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * <p>Passphrase to associate with the encrypted exported private key. </p> <note> <p>When creating your passphrase, you can use any ASCII character except #, $, or %.</p> </note> <p>If you want to later decrypt the private key, you must have the passphrase. You can use the following OpenSSL command to decrypt a private key. After entering the command, you are prompted for the passphrase.</p> <p> <code>openssl rsa -in encrypted_key.pem -out decrypted_key.pem</code> </p>
   * @public
   */
  Passphrase: Uint8Array | undefined;
}

/**
 * @public
 */
export interface ExportCertificateResponse {
  /**
   * <p>The base64 PEM-encoded certificate.</p>
   * @public
   */
  Certificate?: string | undefined;

  /**
   * <p>The base64 PEM-encoded certificate chain. This does not include the certificate that you are exporting.</p>
   * @public
   */
  CertificateChain?: string | undefined;

  /**
   * <p>The encrypted private key associated with the public key in the certificate. The key is output in PKCS #8 format and is base64 PEM-encoded. </p>
   * @public
   */
  PrivateKey?: string | undefined;
}

/**
 * <p>Object containing expiration events options associated with an Amazon Web Services account.</p>
 * @public
 */
export interface ExpiryEventsConfiguration {
  /**
   * <p>Specifies the number of days prior to certificate expiration when ACM starts generating <code>EventBridge</code> events. ACM sends one event per day per certificate until the certificate expires. By default, accounts receive events starting 45 days before certificate expiration.</p>
   * @public
   */
  DaysBeforeExpiry?: number | undefined;
}

/**
 * @public
 */
export interface GetAccountConfigurationResponse {
  /**
   * <p>Expiration events configuration options associated with the Amazon Web Services account.</p>
   * @public
   */
  ExpiryEvents?: ExpiryEventsConfiguration | undefined;
}

/**
 * @public
 */
export interface GetAcmeExternalAccountBindingCredentialsRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME external account binding.</p>
   * @public
   */
  AcmeExternalAccountBindingArn: string | undefined;
}

/**
 * @public
 */
export interface GetAcmeExternalAccountBindingCredentialsResponse {
  /**
   * <p>The key identifier for the external account binding credentials.</p>
   * @public
   */
  KeyId?: string | undefined;

  /**
   * <p>The MAC key for the external account binding credentials.</p>
   * @public
   */
  MacKey?: string | undefined;
}

/**
 * @public
 */
export interface GetCertificateRequest {
  /**
   * <p>String that contains a certificate ARN in the following format:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>
   * @public
   */
  CertificateArn: string | undefined;
}

/**
 * @public
 */
export interface GetCertificateResponse {
  /**
   * <p>The ACM-issued certificate corresponding to the ARN specified as input.</p>
   * @public
   */
  Certificate?: string | undefined;

  /**
   * <p>Certificates forming the requested certificate's chain of trust. The chain consists of the certificate of the issuing CA and the intermediate certificates of any other subordinate CAs. </p>
   * @public
   */
  CertificateChain?: string | undefined;
}

/**
 * @public
 */
export interface GetInventoryConfigurationInput {}

/**
 * Certificate expiry notifications for the organization. A notification is sent at the chosen Frequency for each
 * certificate that is not expired or revoked and whose NotAfter is within LeadTimeDays.
 *
 * With Enabled true, the topic must be a standard (non-FIFO) Amazon SNS topic in the management account and the home
 * Region. It must also be in the partition of the endpoint you call. PutInventoryConfiguration checks only the ARN.
 * Each save with Enabled true verifies the topic again after the call returns. Nothing is delivered until
 * LastDeliveryStatus is VERIFIED.
 *
 * Notifications are sent only while inventory Status is ENABLED. The setting is returned as saved.
 * @public
 */
export interface InventoryExpiryNotification {
  /**
   * Whether notifications are sent. Defaults to false. When true, Channel and TopicArn are required.
   * @public
   */
  Enabled?: boolean | undefined;

  /**
   * Where notifications are delivered. Set together with TopicArn.
   * @public
   */
  Channel?: InventoryNotificationChannel | undefined;

  /**
   * The Amazon SNS topic to publish to. Set together with Channel.
   * @public
   */
  TopicArn?: string | undefined;

  /**
   * Days before NotAfter that notifications start: 7, 30, 60, or 90. Defaults to 7.
   * @public
   */
  LeadTimeDays?: number | undefined;

  /**
   * How often a notification is sent for a certificate within LeadTimeDays. Defaults to ONCE.
   * @public
   */
  Frequency?: InventoryNotificationFrequency | undefined;
}

/**
 * A scheduled change to the ACM plan: a move to a lower plan, or the end of the plan. A move to a higher plan takes
 * effect immediately, so it is never scheduled.
 * @public
 */
export interface InventoryTierScheduledChange {
  /**
   * The lower plan that takes effect. Absent when the plan ends with no plan to follow.
   * @public
   */
  Tier?: InventoryTier | undefined;

  /**
   * When the change takes effect.
   * @public
   */
  EffectiveAt: Date | undefined;
}

/**
 * The organization's ACM plan, whether it is in effect yet, and any scheduled change to it.
 * @public
 */
export interface InventoryTierConfiguration {
  /**
   * The plan in effect, or, while Status is PENDING, the plan being applied.
   * @public
   */
  Tier: InventoryTier | undefined;

  /**
   * PENDING while a requested plan is not yet in effect, usually for a few seconds after PutInventoryConfiguration.
   * ACTIVE after the plan takes effect. A scheduled downgrade or end of the plan shows as ACTIVE with a
   * ScheduledChange.
   * @public
   */
  Status: InventoryTierStatus | undefined;

  /**
   * A change that is scheduled but not yet in effect: a move to a lower plan, or the end of the plan. Absent when
   * no change is scheduled.
   * @public
   */
  ScheduledChange?: InventoryTierScheduledChange | undefined;
}

/**
 * The latest verification or delivery outcome for the configured topic.
 * @public
 */
export interface InventoryNotificationDeliveryStatus {
  /**
   * The latest outcome.
   * @public
   */
  Status: InventoryNotificationDeliveryStatusCode | undefined;

  /**
   * When Status last changed. Can be absent while PENDING_VERIFICATION.
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * Why verification or delivery failed. Present only for VERIFICATION_FAILED and DELIVERY_FAILED.
   * @public
   */
  Message?: string | undefined;
}

/**
 * Why provisioning failed.
 * @public
 */
export interface ProvisioningStatusReason {
  /**
   * The cause, as a code.
   * @public
   */
  Code: ProvisioningStatusReasonCode | undefined;

  /**
   * The cause and what to do about it, for a person to read.
   * @public
   */
  Message?: string | undefined;
}

/**
 * Whether Certificate actions for organizations are on, and how far their setup has progressed. Certificate actions
 * are the operations that act on certificates and certificate authorities in the organization's member accounts, such
 * as RenewMemberCertificate.
 * @public
 */
export interface LifecycleManagementConfiguration {
  /**
   * Whether Certificate actions for organizations are on. Certificate actions are the operations that act on
   * certificates and certificate authorities in the organization's member accounts, such as RenewMemberCertificate.
   * DISABLED until they are first turned on.
   * @public
   */
  Status: LifecycleManagementStatus | undefined;

  /**
   * How far setup of Certificate actions for organizations has progressed in the organization's member accounts.
   * @public
   */
  ProvisioningStatus: ProvisioningStatus | undefined;

  /**
   * Why setup failed. Present only when ProvisioningStatus is FAILED.
   * @public
   */
  ProvisioningStatusReason?: ProvisioningStatusReason | undefined;
}

/**
 * The Regions to collect from.
 * @public
 */
export interface RegionalScope {
  /**
   * How the Regions list is applied.
   * @public
   */
  Mode: RegionalScopeMode | undefined;

  /**
   * The Regions to include or exclude. Required when Mode is INCLUDE or EXCLUDE, and not allowed
   * when Mode is ALL_REGIONS.
   * @public
   */
  Regions?: string[] | undefined;
}

/**
 * The organization's inventory configuration.
 * @public
 */
export interface InventoryConfiguration {
  /**
   * The Regions collected from.
   * @public
   */
  RegionalScope: RegionalScope | undefined;

  /**
   * The accounts collected from.
   * @public
   */
  AccountScope: AccountScope | undefined;

  /**
   * How many days inventory data is kept.
   * @public
   */
  DataRetentionDays: number | undefined;

  /**
   * Whether collection is on. After a DISABLED request while the organization has an ACM plan, Status stays ENABLED
   * until the plan ends at the end of the billing period.
   * @public
   */
  Status: InventoryStatus | undefined;

  /**
   * How far setup of the current configuration has progressed in the organization's accounts.
   * @public
   */
  ProvisioningStatus: ProvisioningStatus | undefined;

  /**
   * Why setup failed. Present only when ProvisioningStatus is FAILED.
   * @public
   */
  ProvisioningStatusReason?: ProvisioningStatusReason | undefined;

  /**
   * The home Region: the Region where the configuration is managed. It is the Region of the first
   * PutInventoryConfiguration call.
   * @public
   */
  HomeRegion: string | undefined;

  /**
   * The state of Certificate actions for organizations. Certificate actions are the operations that act on
   * certificates and certificate authorities in the organization's member accounts, such as RenewMemberCertificate.
   * Status is DISABLED until certificate actions are first turned on.
   * @public
   */
  LifecycleManagement: LifecycleManagementConfiguration | undefined;

  /**
   * Certificate expiry notifications as stored. Until they are configured, Enabled is false, LeadTimeDays is 7, and
   * Frequency is ONCE.
   * @public
   */
  ExpiryNotification: InventoryExpiryNotification | undefined;

  /**
   * The latest verification or delivery outcome for ExpiryNotification. Absent while inventory Status is DISABLED or
   * notifications are off.
   * @public
   */
  LastDeliveryStatus?: InventoryNotificationDeliveryStatus | undefined;

  /**
   * The organization's ACM plan. Present while the organization has a plan or one is being applied, and while a
   * scheduled change is pending. Absent when the organization has no plan. Only GetInventoryConfiguration returns
   * it. PutInventoryConfiguration never does.
   * @public
   */
  InventoryTierConfiguration?: InventoryTierConfiguration | undefined;
}

/**
 * @public
 */
export interface GetInventoryConfigurationOutput {
  /**
   * The organization's inventory configuration.
   * @public
   */
  Configuration: InventoryConfiguration | undefined;
}

/**
 * Options for the EXPIRY_WINDOW aggregate. This aggregate has no options.
 * @public
 */
export interface InventoryExpiryWindowOptions {}

/**
 * Options for the HIGHEST_FINDING_SEVERITY aggregate.
 * @public
 */
export interface InventoryHighestFindingSeverityOptions {
  /**
   * Adds a second breakdown to the result. CERTIFICATE_TYPE returns the severity groups of each certificate type, in
   * CertificateTypeGroups. These come from the same precomputed counts as Groups. The result is FAILED until the
   * organization's per-type counts have first been computed. If you omit it, the result has only the severity
   * groups.
   * @public
   */
  GroupBy?: InventoryHighestFindingSeverityGroupBy | undefined;
}

/**
 * Options for the IN_USE aggregate. This aggregate has no options.
 * @public
 */
export interface InventoryInUseOptions {}

/**
 * Options for the ISSUANCE_TYPE aggregate. This aggregate has no options.
 * @public
 */
export interface InventoryIssuanceTypeOptions {}

/**
 * Options for the KEY_ALGORITHM aggregate. This aggregate has no options.
 * @public
 */
export interface InventoryKeyAlgorithmOptions {}

/**
 * Options for the REGION aggregate. This aggregate has no options.
 * @public
 */
export interface InventoryRegionOptions {}

/**
 * Selects one aggregate and carries its options. Only HighestFindingSeverity takes options. Each member returns the
 * InventoryAggregateResult with the matching Aggregate:
 * - ExpiryWindow: EXPIRY_WINDOW
 * - IssuanceType: ISSUANCE_TYPE
 * - Region: REGION
 * - InUse: IN_USE
 * - KeyAlgorithm: KEY_ALGORITHM
 * - HighestFindingSeverity: HIGHEST_FINDING_SEVERITY
 * @public
 */
export type InventoryAggregateRequest =
  | InventoryAggregateRequest.ExpiryWindowMember
  | InventoryAggregateRequest.HighestFindingSeverityMember
  | InventoryAggregateRequest.InUseMember
  | InventoryAggregateRequest.IssuanceTypeMember
  | InventoryAggregateRequest.KeyAlgorithmMember
  | InventoryAggregateRequest.RegionMember
  | InventoryAggregateRequest.$UnknownMember;

/**
 * @public
 */
export namespace InventoryAggregateRequest {
  /**
   * Requests expiry-window groups.
   * @public
   */
  export interface ExpiryWindowMember {
    ExpiryWindow: InventoryExpiryWindowOptions;
    IssuanceType?: never;
    Region?: never;
    InUse?: never;
    KeyAlgorithm?: never;
    HighestFindingSeverity?: never;
    $unknown?: never;
  }

  /**
   * Requests issuance-type groups.
   * @public
   */
  export interface IssuanceTypeMember {
    ExpiryWindow?: never;
    IssuanceType: InventoryIssuanceTypeOptions;
    Region?: never;
    InUse?: never;
    KeyAlgorithm?: never;
    HighestFindingSeverity?: never;
    $unknown?: never;
  }

  /**
   * Requests Region groups.
   * @public
   */
  export interface RegionMember {
    ExpiryWindow?: never;
    IssuanceType?: never;
    Region: InventoryRegionOptions;
    InUse?: never;
    KeyAlgorithm?: never;
    HighestFindingSeverity?: never;
    $unknown?: never;
  }

  /**
   * Requests usage-presence groups.
   * @public
   */
  export interface InUseMember {
    ExpiryWindow?: never;
    IssuanceType?: never;
    Region?: never;
    InUse: InventoryInUseOptions;
    KeyAlgorithm?: never;
    HighestFindingSeverity?: never;
    $unknown?: never;
  }

  /**
   * Requests key-algorithm groups.
   * @public
   */
  export interface KeyAlgorithmMember {
    ExpiryWindow?: never;
    IssuanceType?: never;
    Region?: never;
    InUse?: never;
    KeyAlgorithm: InventoryKeyAlgorithmOptions;
    HighestFindingSeverity?: never;
    $unknown?: never;
  }

  /**
   * Requests groups by the highest severity among each certificate's open findings. Certificates whose findings have
   * not been evaluated are counted in a NOT_EVALUATED group, so the groups sum to CertificateCount.
   * @public
   */
  export interface HighestFindingSeverityMember {
    ExpiryWindow?: never;
    IssuanceType?: never;
    Region?: never;
    InUse?: never;
    KeyAlgorithm?: never;
    HighestFindingSeverity: InventoryHighestFindingSeverityOptions;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    ExpiryWindow?: never;
    IssuanceType?: never;
    Region?: never;
    InUse?: never;
    KeyAlgorithm?: never;
    HighestFindingSeverity?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    ExpiryWindow: (value: InventoryExpiryWindowOptions) => T;
    IssuanceType: (value: InventoryIssuanceTypeOptions) => T;
    Region: (value: InventoryRegionOptions) => T;
    InUse: (value: InventoryInUseOptions) => T;
    KeyAlgorithm: (value: InventoryKeyAlgorithmOptions) => T;
    HighestFindingSeverity: (value: InventoryHighestFindingSeverityOptions) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetInventoryInsightsInput {
  /**
   * The aggregates to return, 0 to 25 entries. CertificateCount is always returned and needs no entry, so an empty
   * list returns CertificateCount with an empty Aggregates list. Each aggregate can appear at most once. A repeated
   * aggregate, or an aggregate the service does not support, returns ValidationException.
   * @public
   */
  RequestedAggregates: InventoryAggregateRequest[] | undefined;
}

/**
 * A group in an aggregate result. For EXPIRY_WINDOW, Value is absent, and MinDays and MaxDays bound the window. The
 * expired group has MaxDays -1 and no MinDays. The 91 or more group has MinDays 91 and no MaxDays. For ranked
 * aggregates, MinDays and MaxDays are absent.
 * @public
 */
export interface InventoryAggregateGroup {
  /**
   * The group key for a ranked aggregate:
   * - ISSUANCE_TYPE: the IssuanceType value.
   * - REGION: the Region code.
   * - IN_USE: "true" or "false".
   * - KEY_ALGORITHM: the InventoryKeyAlgorithm value.
   * - HIGHEST_FINDING_SEVERITY: the CertificateHealthSeverity value.
   *
   * Absent for EXPIRY_WINDOW. Clients must accept values they do not know. 1 to 256 characters.
   * @public
   */
  Value?: string | undefined;

  /**
   * The number of certificates in the group.
   * @public
   */
  Count: number | undefined;

  /**
   * Inclusive lower bound, in whole days remaining. Absent on the expired EXPIRY_WINDOW group, which has MaxDays -1.
   * @public
   */
  MinDays?: number | undefined;

  /**
   * Inclusive upper bound, in whole days remaining. On the expired EXPIRY_WINDOW group, it is -1. This means the
   * certificate had already expired: its NotAfter is before the result's UpdatedAt. That group has no MinDays. -1 is
   * the only negative value. Absent on the 91 or more group.
   * @public
   */
  MaxDays?: number | undefined;
}

/**
 * The HIGHEST_FINDING_SEVERITY groups of one certificate type. They are ranked like the aggregate's own groups. Groups
 * with a count of 0 are omitted, and the rest are ordered by Count, descending, and then by Value, ascending. The
 * NOT_EVALUATED group counts this type's certificates whose findings have not been evaluated yet. This is
 * CertificateCount minus the type's evaluated groups, so the groups sum to CertificateCount.
 * @public
 */
export interface InventoryCertificateTypeGroup {
  /**
   * The certificate type these groups count.
   * @public
   */
  CertificateType: InventoryCertificateType | undefined;

  /**
   * The number of certificates of this type in the organization's inventory, evaluated or not. It comes from the
   * same precomputed counts as GetInventoryInsightsOutput.CertificateCount.
   * @public
   */
  CertificateCount: number | undefined;

  /**
   * The severity groups of this certificate type, with the CertificateHealthSeverity value as each group's Value.
   * @public
   */
  Groups: InventoryAggregateGroup[] | undefined;
}

/**
 * One requested aggregate and its groups.
 *
 * EXPIRY_WINDOW always returns its six fixed groups, including groups with a count of 0. They are ordered from expired
 * to 91 or more days.
 *
 * ISSUANCE_TYPE, REGION, IN_USE, KEY_ALGORITHM, and HIGHEST_FINDING_SEVERITY are ranked aggregates. A ranked aggregate
 * omits groups with a count of 0. It orders groups by Count, descending, and then by Value, ascending. It returns at
 * most 100 groups, and OtherCount carries the remainder.
 * @public
 */
export interface InventoryAggregateResult {
  /**
   * The aggregate this result reports.
   * @public
   */
  Aggregate: InventoryAggregate | undefined;

  /**
   * COMPLETE results include Groups; FAILED results omit them.
   * @public
   */
  Status: InventoryAggregateStatus | undefined;

  /**
   * When this aggregate's counts were last recomputed, in UTC. EXPIRY_WINDOW measures days remaining from this time.
   * Absent when Status is FAILED, or when the organization's counts have not been computed yet.
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * Present only when Status is COMPLETE. Can be empty for a ranked aggregate.
   * @public
   */
  Groups?: InventoryAggregateGroup[] | undefined;

  /**
   * The total count of certificates in ranked groups beyond the 100 returned. Absent when every group was
   * returned.
   * @public
   */
  OtherCount?: number | undefined;

  /**
   * The severity groups of each certificate type. Present only on a COMPLETE HIGHEST_FINDING_SEVERITY result
   * requested with GroupBy CERTIFICATE_TYPE. Groups still holds the severity groups of all certificate types. A
   * certificate type with no certificates is omitted. The rest are ordered alphabetically by CertificateType value.
   * @public
   */
  CertificateTypeGroups?: InventoryCertificateTypeGroup[] | undefined;
}

/**
 * @public
 */
export interface GetInventoryInsightsOutput {
  /**
   * The number of certificates in the organization's inventory.
   * @public
   */
  CertificateCount: number | undefined;

  /**
   * When CertificateCount was last recomputed, in UTC. Absent when the organization's counts have not been
   * computed yet.
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * One result for each requested aggregate, in request order.
   * @public
   */
  Aggregates: InventoryAggregateResult[] | undefined;
}

/**
 * @public
 */
export interface ImportCertificateRequest {
  /**
   * <p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of an imported certificate to replace. To import a new certificate, omit this field. </p>
   * @public
   */
  CertificateArn?: string | undefined;

  /**
   * <p>The certificate to import.</p>
   * @public
   */
  Certificate: Uint8Array | undefined;

  /**
   * <p>The private key that matches the public key in the certificate.</p>
   * @public
   */
  PrivateKey: Uint8Array | undefined;

  /**
   * <p>The PEM encoded certificate chain.</p>
   * @public
   */
  CertificateChain?: Uint8Array | undefined;

  /**
   * <p>One or more resource tags to associate with the imported certificate. </p> <p>Note: You cannot apply tags when reimporting a certificate.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface ImportCertificateResponse {
  /**
   * <p>The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Name (ARN)</a> of the imported certificate.</p>
   * @public
   */
  CertificateArn?: string | undefined;
}

/**
 * @public
 */
export interface ListAcmeAccountsRequest {
  /**
   * <p>A token for pagination.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn: string | undefined;
}

/**
 * @public
 */
export interface ListAcmeAccountsResponse {
  /**
   * <p>The list of ACME accounts.</p>
   * @public
   */
  AcmeAccounts?: AcmeAccountSummary[] | undefined;

  /**
   * <p>A token for pagination.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAcmeDomainValidationsRequest {
  /**
   * <p>A token for pagination.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn: string | undefined;
}

/**
 * @public
 */
export interface ListAcmeDomainValidationsResponse {
  /**
   * <p>The list of domain validations.</p>
   * @public
   */
  AcmeDomainValidations?: AcmeDomainValidationSummary[] | undefined;

  /**
   * <p>A token for pagination.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAcmeEndpointsRequest {
  /**
   * <p>A token for pagination.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListAcmeEndpointsResponse {
  /**
   * <p>The list of ACME endpoints.</p>
   * @public
   */
  AcmeEndpoints?: AcmeEndpointSummary[] | undefined;

  /**
   * <p>A token for pagination.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAcmeExternalAccountBindingsRequest {
  /**
   * <p>A token for pagination.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn: string | undefined;
}

/**
 * @public
 */
export interface ListAcmeExternalAccountBindingsResponse {
  /**
   * <p>The list of external account bindings.</p>
   * @public
   */
  ExternalAccountBindings?: AcmeExternalAccountBindingSummary[] | undefined;

  /**
   * <p>A token for pagination.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCertificateDomainValidationsRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the certificate for which to list domain validation summaries.</p>
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * <p>A token returned by a previous call to <code>ListCertificateDomainValidations</code>. If the number of results exceeds <code>MaxItems</code>, use this token to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of domain validation summaries to return. If you don't specify a value, the default is 1000.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Contains the CNAME record that you must add to your DNS configuration to validate domain ownership using DNS validation.</p>
 * @public
 */
export interface DnsValidationChallenge {
  /**
   * <p>The CNAME record that ACM creates for DNS validation. Add this record to your DNS configuration to prove that you own or control the domain.</p>
   * @public
   */
  ResourceRecord?: ResourceRecord | undefined;
}

/**
 * <p>Contains the email addresses used for email-based domain validation.</p>
 * @public
 */
export interface EmailValidationChallenge {
  /**
   * <p>A list of email addresses that ACM uses to send domain validation emails.</p>
   * @public
   */
  ValidationEmails?: string[] | undefined;

  /**
   * <p>The domain name that ACM uses to send validation emails.</p>
   * @public
   */
  ValidationDomain?: string | undefined;
}

/**
 * <p>Contains the challenge details that you use to prove domain ownership. Only one member is set, depending on the validation method.</p>
 * @public
 */
export type ValidationChallenge =
  | ValidationChallenge.DnsValidationChallengeMember
  | ValidationChallenge.EmailValidationChallengeMember
  | ValidationChallenge.$UnknownMember;

/**
 * @public
 */
export namespace ValidationChallenge {
  /**
   * <p>Contains the email addresses used for email-based domain validation.</p>
   * @public
   */
  export interface EmailValidationChallengeMember {
    EmailValidationChallenge: EmailValidationChallenge;
    DnsValidationChallenge?: never;
    $unknown?: never;
  }

  /**
   * <p>Contains the CNAME record that you must add to your DNS configuration to validate domain ownership using DNS validation.</p>
   * @public
   */
  export interface DnsValidationChallengeMember {
    EmailValidationChallenge?: never;
    DnsValidationChallenge: DnsValidationChallenge;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    EmailValidationChallenge?: never;
    DnsValidationChallenge?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    EmailValidationChallenge: (value: EmailValidationChallenge) => T;
    DnsValidationChallenge: (value: DnsValidationChallenge) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Contains the validation method, validation status, and validation challenge details for a domain. This structure appears in <a>DomainValidationSummary</a> as both the active and requested validation configuration.</p>
 * @public
 */
export interface ValidationConfiguration {
  /**
   * <p>The validation method for this configuration. Valid values:</p> <ul> <li> <p> <code>DNS</code> – Validation using a CNAME record added to your DNS configuration.</p> </li> <li> <p> <code>EMAIL</code> – Validation using an approval email sent to domain contacts.</p> </li> <li> <p> <code>HTTP</code> – Validation using an HTTP resource placed on your web server.</p> </li> </ul>
   * @public
   */
  ValidationMethod?: ValidationMethod | undefined;

  /**
   * <p>The validation challenge details for this configuration. The structure varies by validation method: for DNS validation, contains a <code>DnsValidationChallenge</code> with the CNAME record to add; for email validation, contains an <code>EmailValidationChallenge</code> with the validation email addresses.</p>
   * @public
   */
  ValidationChallenge?: ValidationChallenge | undefined;

  /**
   * <p>The validation status for this domain. Valid values:</p> <ul> <li> <p> <code>PENDING_VALIDATION</code> – The domain is waiting for validation to complete.</p> </li> <li> <p> <code>SUCCESS</code> – Validation completed successfully.</p> </li> <li> <p> <code>FAILED</code> – Validation failed.</p> </li> </ul>
   * @public
   */
  ValidationStatus?: DomainStatus | undefined;
}

/**
 * <p>Contains per-domain validation information for a certificate. This structure is returned as a member of the <a>ListCertificateDomainValidations</a> response.</p>
 * @public
 */
export interface DomainValidationSummary {
  /**
   * <p>The fully qualified domain name (FQDN) in the certificate for which this validation summary applies.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The validation configuration currently in effect for this domain. This reflects the validation method that ACM is currently using to validate domain ownership (for example, email or DNS).</p>
   * @public
   */
  ActiveValidationConfiguration?: ValidationConfiguration | undefined;

  /**
   * <p>The validation configuration for a pending validation method migration. This field is present only when a migration is in progress (for example, from email to DNS validation). It contains the target validation method, the current validation status, and the validation challenge details (such as the CNAME record to add to your DNS configuration).</p>
   * @public
   */
  RequestedValidationConfiguration?: ValidationConfiguration | undefined;
}

/**
 * @public
 */
export interface ListCertificateDomainValidationsResponse {
  /**
   * <p>A list of <a>DomainValidationSummary</a> objects, one for each domain on the certificate. Each object contains the domain name and its active and requested validation configurations.</p>
   * @public
   */
  DomainValidationSummaryList?: DomainValidationSummary[] | undefined;

  /**
   * <p>If the number of results exceeds <code>MaxItems</code>, this token is included in the response. Use this token in a subsequent <code>ListCertificateDomainValidations</code> request to retrieve the next page of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>This structure can be used in the <a>ListCertificates</a> action to filter the output of the certificate list. </p>
 * @public
 */
export interface Filters {
  /**
   * <p>Specify one or more <a>ExtendedKeyUsage</a> extension values.</p>
   * @public
   */
  extendedKeyUsage?: ExtendedKeyUsageName[] | undefined;

  /**
   * <p>Specify one or more <a>KeyUsage</a> extension values.</p>
   * @public
   */
  keyUsage?: KeyUsageName[] | undefined;

  /**
   * <p>Specify one or more algorithms that can be used to generate key pairs.</p> <p>Default filtering returns only <code>RSA_1024</code> and <code>RSA_2048</code> certificates that have at least one domain. To return other certificate types, provide the desired type signatures in a comma-separated list. For example, <code>"keyTypes": ["RSA_2048","RSA_4096"]</code> returns both <code>RSA_2048</code> and <code>RSA_4096</code> certificates.</p>
   * @public
   */
  keyTypes?: KeyAlgorithm[] | undefined;

  /**
   * <p>Specify <code>ENABLED</code> or <code>DISABLED</code> to identify certificates that can be exported.</p>
   * @public
   */
  exportOption?: CertificateExport | undefined;

  /**
   * <p>Identifies the Amazon Web Services service that manages the certificate issued by ACM.</p>
   * @public
   */
  managedBy?: CertificateManagedBy | undefined;
}

/**
 * @public
 */
export interface ListCertificatesRequest {
  /**
   * <p>Filter the certificate list by status value.</p>
   * @public
   */
  CertificateStatuses?: CertificateStatus[] | undefined;

  /**
   * <p>Filter the certificate list by certificate key pair origin. Specify one or more <code>CertificateKeyPairOrigin</code> values. Default filtering returns only certificates with key pair origin of <code>AWS_MANAGED</code> and <code>CUSTOMER_PROVIDED</code>.</p>
   * @public
   */
  CertificateKeyPairOrigins?: CertificateKeyPairOrigin[] | undefined;

  /**
   * <p>Filter the certificate list by root hierarchy type. Specify one or more <code>RootHierarchyType</code> values. By default, this action does not return certificates with a <code>RootHierarchyType</code> of <code>N2_AMAZON_MANAGED</code> or <code>N2_SFG2_AMAZON_MANAGED</code>. To list only Amazon N2 certificates, specify one or both of these values in the <code>RootHierarchyTypes</code> filter.</p>
   * @public
   */
  RootHierarchyTypes?: RootHierarchyType[] | undefined;

  /**
   * <p>Filter the certificate list. For more information, see the <a>Filters</a> structure.</p>
   * @public
   */
  Includes?: Filters | undefined;

  /**
   * <p>Use this parameter only when paginating results and only in a subsequent request after you receive a response with truncated results. Set it to the value of <code>NextToken</code> from the response you just received.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Use this parameter when paginating results to specify the maximum number of items to return in the response. If additional items exist beyond the number you specify, the <code>NextToken</code> element is sent in the response. Use this <code>NextToken</code> value in a subsequent request to retrieve additional items.</p>
   * @public
   */
  MaxItems?: number | undefined;

  /**
   * <p>Specifies the field to sort results by. If you specify <code>SortBy</code>, you must also specify <code>SortOrder</code>.</p>
   * @public
   */
  SortBy?: SortBy | undefined;

  /**
   * <p>Specifies the order of sorted results. If you specify <code>SortOrder</code>, you must also specify <code>SortBy</code>.</p>
   * @public
   */
  SortOrder?: SortOrder | undefined;
}

/**
 * <p>This structure is returned in the response object of <a>ListCertificates</a> action. </p>
 * @public
 */
export interface CertificateSummary {
  /**
   * <p>Amazon Resource Name (ARN) of the certificate. This is of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>
   * @public
   */
  CertificateArn?: string | undefined;

  /**
   * <p>Fully qualified domain name (FQDN), such as www.example.com or example.com, for the certificate.</p>
   * @public
   */
  DomainName?: string | undefined;

  /**
   * <p>One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate. The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website. </p> <p>When called by <a href="https://docs.aws.amazon.com/acm/latest/APIReference/API_ListCertificates.html">ListCertificates</a>, this parameter will only return the first 100 subject alternative names included in the certificate. To display the full list of subject alternative names, use <a href="https://docs.aws.amazon.com/acm/latest/APIReference/API_DescribeCertificate.html">DescribeCertificate</a>.</p>
   * @public
   */
  SubjectAlternativeNameSummaries?: string[] | undefined;

  /**
   * <p>When called by <a href="https://docs.aws.amazon.com/acm/latest/APIReference/API_ListCertificates.html">ListCertificates</a>, indicates whether the full list of subject alternative names has been included in the response. If false, the response includes all of the subject alternative names included in the certificate. If true, the response only includes the first 100 subject alternative names included in the certificate. To display the full list of subject alternative names, use <a href="https://docs.aws.amazon.com/acm/latest/APIReference/API_DescribeCertificate.html">DescribeCertificate</a>.</p>
   * @public
   */
  HasAdditionalSubjectAlternativeNames?: boolean | undefined;

  /**
   * <p>The status of the certificate.</p> <p>A certificate enters status PENDING_VALIDATION upon being requested, unless it fails for any of the reasons given in the troubleshooting topic <a href="https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-failed.html">Certificate request fails</a>. ACM makes repeated attempts to validate a certificate for 72 hours and then times out. If a certificate shows status FAILED or VALIDATION_TIMED_OUT, delete the request, correct the issue with <a href="https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html">DNS validation</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-validation.html">Email validation</a>, and try again. If validation succeeds, the certificate enters status ISSUED. </p>
   * @public
   */
  Status?: CertificateStatus | undefined;

  /**
   * <p>The source of the certificate. For certificates provided by ACM, this value is <code>AMAZON_ISSUED</code>. For certificates that you imported with <a>ImportCertificate</a>, this value is <code>IMPORTED</code>. ACM does not provide <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-renewal.html">managed renewal</a> for imported certificates. For more information about the differences between certificates that you import and those that ACM provides, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing Certificates</a> in the <i>Certificate Manager User Guide</i>. </p>
   * @public
   */
  Type?: CertificateType | undefined;

  /**
   * <p>The algorithm that was used to generate the public-private key pair.</p>
   * @public
   */
  KeyAlgorithm?: KeyAlgorithm | undefined;

  /**
   * <p>A list of Key Usage X.509 v3 extension objects. Each object is a string value that identifies the purpose of the public key contained in the certificate. Possible extension values include DIGITAL_SIGNATURE, KEY_ENCHIPHERMENT, NON_REPUDIATION, and more.</p>
   * @public
   */
  KeyUsages?: KeyUsageName[] | undefined;

  /**
   * <p>Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID). </p>
   * @public
   */
  ExtendedKeyUsages?: ExtendedKeyUsageName[] | undefined;

  /**
   * <p>Indicates if export is enabled for the certificate.</p>
   * @public
   */
  ExportOption?: CertificateExport | undefined;

  /**
   * <p>Indicates whether the certificate is currently in use by any Amazon Web Services resources.</p>
   * @public
   */
  InUse?: boolean | undefined;

  /**
   * <p>Indicates whether the certificate has been exported.</p>
   * @public
   */
  Exported?: boolean | undefined;

  /**
   * <p>Specifies whether the certificate is eligible for renewal. At this time, only exported private certificates can be renewed with the <a>RenewCertificate</a> command.</p>
   * @public
   */
  RenewalEligibility?: RenewalEligibility | undefined;

  /**
   * <p>The time before which the certificate is not valid.</p>
   * @public
   */
  NotBefore?: Date | undefined;

  /**
   * <p>The time after which the certificate is not valid.</p>
   * @public
   */
  NotAfter?: Date | undefined;

  /**
   * <p>The time at which the certificate was requested.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The time at which the certificate was issued. This value exists only when the certificate type is <code>AMAZON_ISSUED</code>. </p>
   * @public
   */
  IssuedAt?: Date | undefined;

  /**
   * <p>The date and time when the certificate was imported. This value exists only when the certificate type is <code>IMPORTED</code>. </p>
   * @public
   */
  ImportedAt?: Date | undefined;

  /**
   * <p>The time at which the certificate was revoked. This value exists only when the certificate status is <code>REVOKED</code>. </p>
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * <p>Identifies the Amazon Web Services service that manages the certificate issued by ACM.</p>
   * @public
   */
  ManagedBy?: CertificateManagedBy | undefined;

  /**
   * <p>The origin of the certificate's key pair.</p>
   * @public
   */
  CertificateKeyPairOrigin?: CertificateKeyPairOrigin | undefined;

  /**
   * <p>The Extended Key Usage profile of the certificate. This value exists only for Amazon N2 certificates. If <code>CertificateUsage</code> was omitted from the request, this value is <code>CLIENT_AND_SERVER_AUTH</code>.</p>
   * @public
   */
  CertificateUsage?: CertificateUsage | undefined;

  /**
   * <p>The root hierarchy from which the certificate was issued. This value exists only for Amazon N2 certificates, which have a <code>Type</code> of <code>AMAZON_ISSUED</code>.</p>
   * @public
   */
  RootHierarchyType?: RootHierarchyType | undefined;
}

/**
 * @public
 */
export interface ListCertificatesResponse {
  /**
   * <p>When the list is truncated, this value is present and contains the value to use for the <code>NextToken</code> parameter in a subsequent pagination request.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A list of ACM certificates.</p>
   * @public
   */
  CertificateSummaryList?: CertificateSummary[] | undefined;
}

/**
 * @public
 */
export interface ListInventoryFindingsInput {
  /**
   * The identifier of the certificate whose findings to list, as SearchInventory returns it.
   * @public
   */
  CertificateIdentifier: string | undefined;

  /**
   * Return only findings of this severity. Omit it to return findings of every severity.
   * @public
   */
  Severity?: FindingSeverity | undefined;

  /**
   * The maximum number of findings to return, 1 to 100. Defaults to 25.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The NextToken from the previous response, to read the next page.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * The ACM certificate a finding was evaluated on.
 * @public
 */
export interface SeriesFindingContext {
  /**
   * The ARN of the ACM certificate.
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * The account that holds the ACM certificate.
   * @public
   */
  AccountId: string | undefined;

  /**
   * The Region of the ACM certificate.
   * @public
   */
  Region: string | undefined;
}

/**
 * What a rule evaluated. Exactly one member is set. Members can be added; clients must accept members they do
 * not know.
 * @public
 */
export type FindingScope =
  | FindingScope.SeriesMember
  | FindingScope.$UnknownMember;

/**
 * @public
 */
export namespace FindingScope {
  /**
   * The ACM certificate ARN, account, and Region of the series the rule evaluated. A series is the set of
   * certificates that one ACM certificate holds across renewals and reimports.
   * @public
   */
  export interface SeriesMember {
    Series: SeriesFindingContext;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Series?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Series: (value: SeriesFindingContext) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * One open finding: a problem a rule found in what it evaluated. Only open findings are returned, so a finding has
 * no status.
 * @public
 */
export interface InventoryFinding {
  /**
   * Identifies the finding. It stays the same for the same rule and the same evaluated subject, across evaluations
   * and pages. Use it to recognize a finding that is returned again. It is opaque: do not parse it or build one.
   * @public
   */
  FindingId: string | undefined;

  /**
   * The identifier of the certificate whose findings were requested.
   * @public
   */
  CertificateIdentifier: string | undefined;

  /**
   * The rule that produced the finding.
   * @public
   */
  RuleId: FindingRuleId | undefined;

  /**
   * How severe the finding is.
   * @public
   */
  Severity: FindingSeverity | undefined;

  /**
   * What the rule evaluated.
   * @public
   */
  Scope: FindingScope | undefined;

  /**
   * Why the rule fired, for a rule with more than one cause. FindingReason lists which rules return which
   * reasons. Absent for a rule with one cause.
   * @public
   */
  Reason?: FindingReason | undefined;

  /**
   * What the rule requires, up to 1,024 characters. Absent when the rule does not describe it.
   * @public
   */
  Expected?: string | undefined;

  /**
   * What the rule found, up to 1,024 characters. Absent when the rule does not describe it.
   * @public
   */
  Actual?: string | undefined;

  /**
   * How to resolve the finding, up to 1,024 characters. Absent when the rule does not describe it.
   * @public
   */
  Remediation?: string | undefined;

  /**
   * When the finding was opened or its content last changed, to the second. A change in severity counts as a change
   * in content. Evaluating an unchanged finding again does not change this time.
   * @public
   */
  EvaluatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListInventoryFindingsOutput {
  /**
   * The findings on this page. They are sorted by severity, highest first, then by RuleId in alphabetical order,
   * then in an order unique to each finding. A later page can start with findings that changed since the first page
   * was returned. A changed finding that sorts before the position the NextToken records is returned again once,
   * with its new values.
   * @public
   */
  Findings: InventoryFinding[] | undefined;

  /**
   * The certificate's health, as SearchInventory reports it. It is the highest severity among the certificate's open
   * findings, HEALTHY, or NOT_APPLICABLE. It is NOT_EVALUATED when the certificate's findings have not been
   * evaluated yet.
   * @public
   */
  HighestFindingSeverity: CertificateHealthSeverity | undefined;

  /**
   * Pass this value as NextToken to read the next page. Absent on the last page. The token is opaque; do not parse
   * or build one. A later page also returns any finding that changed after the first page was returned.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * How many findings match in total, not only on this page.
   * Counted when each page is read, so it can change between pages if the inventory changes.
   * @public
   */
  TotalCount: number | undefined;

  /**
   * Whether TotalCount is exact or a lower bound.
   * @public
   */
  TotalCountRelation: TotalCountRelation | undefined;
}

/**
 * @public
 */
export interface ListInventoryRelatedResourcesInput {
  /**
   * The identifier of the certificate whose related resources to list, as SearchInventory returns it.
   * @public
   */
  CertificateIdentifier: string | undefined;

  /**
   * The maximum number of related resources to return, 1 to 100. Defaults to 25.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The NextToken from the previous response, to read the next page.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * What AWS Private Certificate Authority (AWS Private CA) DescribeCertificateAuthority reported for a certificate
 * authority when the inventory read it. Members keep the names AWS Private CA uses in CertificateAuthority. A member
 * is absent when AWS Private CA did not report it in that read.
 * @public
 */
export interface PrivateCaMetadataCertificateAuthority {
  /**
   * When the inventory last read this from AWS Private CA, in UTC. This is the inventory's time, not a time AWS
   * Private CA reports.
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * AWS Private CA Status: where the certificate authority is in its lifecycle. Some values might never appear here,
   * because the inventory records only the certificate authorities it tracks.
   * @public
   */
  Status?: PrivateCaMetadataCertificateAuthorityStatus | undefined;

  /**
   * AWS Private CA Type: root or subordinate.
   * @public
   */
  Type?: PrivateCaCertificateAuthorityType | undefined;

  /**
   * AWS Private CA UsageMode: what certificates the certificate authority issues.
   * @public
   */
  UsageMode?: PrivateCaCertificateAuthorityUsageMode | undefined;

  /**
   * AWS Private CA KeyStorageSecurityStandard: how the certificate authority's private key is stored.
   * @public
   */
  KeyStorageSecurityStandard?: PrivateCaKeyStorageSecurityStandard | undefined;

  /**
   * AWS Private CA Serial: the serial number of the certificate authority's certificate, as AWS Private CA
   * reports it.
   * @public
   */
  Serial?: string | undefined;

  /**
   * AWS Private CA NotBefore: the start of the validity period of the certificate authority's certificate.
   * @public
   */
  NotBefore?: Date | undefined;

  /**
   * AWS Private CA NotAfter: the end of the validity period of the certificate authority's certificate.
   * @public
   */
  NotAfter?: Date | undefined;

  /**
   * AWS Private CA CreatedAt: when the certificate authority was created.
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * AWS Private CA LastStateChangeAt: when the certificate authority's Status last changed.
   * @public
   */
  LastStateChangeAt?: Date | undefined;

  /**
   * AWS Private CA RestorableUntil: until when a deleted certificate authority can be restored. Present only when
   * Status is DELETED.
   * @public
   */
  RestorableUntil?: Date | undefined;
}

/**
 * Metadata for a related resource. Exactly one member is set. The service sets the member that matches the resource's
 * ResourceType:
 * - AcmCertificate for ACM_CERTIFICATE.
 * - PcaCertificateAuthority for PCA_CERTIFICATE_AUTHORITY.
 *
 * Members can be added; clients must accept members they do not know.
 * @public
 */
export type InventoryRelatedResourceMetadata =
  | InventoryRelatedResourceMetadata.AcmCertificateMember
  | InventoryRelatedResourceMetadata.PcaCertificateAuthorityMember
  | InventoryRelatedResourceMetadata.$UnknownMember;

/**
 * @public
 */
export namespace InventoryRelatedResourceMetadata {
  /**
   * Metadata of an ACM_CERTIFICATE, from ACM DescribeCertificate.
   * @public
   */
  export interface AcmCertificateMember {
    AcmCertificate: AcmMetadataCertificate;
    PcaCertificateAuthority?: never;
    $unknown?: never;
  }

  /**
   * Metadata of a PCA_CERTIFICATE_AUTHORITY, from AWS Private Certificate Authority (AWS Private CA)
   * DescribeCertificateAuthority.
   * @public
   */
  export interface PcaCertificateAuthorityMember {
    AcmCertificate?: never;
    PcaCertificateAuthority: PrivateCaMetadataCertificateAuthority;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    AcmCertificate?: never;
    PcaCertificateAuthority?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    AcmCertificate: (value: AcmMetadataCertificate) => T;
    PcaCertificateAuthority: (value: PrivateCaMetadataCertificateAuthority) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * An AWS Certificate Manager or AWS Private Certificate Authority (AWS Private CA) resource that a certificate maps
 * to.
 * @public
 */
export interface InventoryRelatedResource {
  /**
   * The type of the resource.
   * @public
   */
  ResourceType: RelatedResourceType | undefined;

  /**
   * The resource's ARN.
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * How AWS Certificate Manager holds the certificate. Present only for ACM_CERTIFICATE.
   * @public
   */
  IssuanceType?: IssuanceType | undefined;

  /**
   * Whether the ACM certificate still holds this certificate. Present only for ACM_CERTIFICATE.
   * @public
   */
  AssociationStatus?: InventoryAssociationStatus | undefined;

  /**
   * What AWS Certificate Manager (ACM) or AWS Private Certificate Authority (AWS Private CA) reported for the
   * resource named by ResourceArn, when the inventory last read it. The metadata's UpdatedAt says when.
   *
   * It describes that resource, not necessarily this certificate. After a renewal or reimport (AssociationStatus
   * REPLACED), an ACM certificate's metadata describes the certificate it holds now.
   *
   * It is a stored copy, not a live read, and can be as old as the inventory's last read of the resource. Before you
   * act on it, read ACM or AWS Private CA in the owning account. Absent when the inventory holds no read of the
   * resource. Always absent for PCA_CERTIFICATE.
   * @public
   */
  Metadata?: InventoryRelatedResourceMetadata | undefined;
}

/**
 * @public
 */
export interface ListInventoryRelatedResourcesOutput {
  /**
   * The related resources on this page, sorted by ResourceArn in ascending order.
   * @public
   */
  RelatedResources: InventoryRelatedResource[] | undefined;

  /**
   * Pass this value as NextToken to read the next page. Absent on the last page.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * How many related resources the certificate has in total, not only on this page.
   * Counted when each page is read, so it can change between pages if the inventory changes.
   * @public
   */
  TotalCount: number | undefined;

  /**
   * Whether TotalCount is exact or a lower bound.
   * @public
   */
  TotalCountRelation: TotalCountRelation | undefined;
}

/**
 * @public
 */
export interface ListInventoryUsagesInput {
  /**
   * The identifier of the certificate whose usages to list, as SearchInventory returns it.
   * @public
   */
  CertificateIdentifier: string | undefined;

  /**
   * The maximum number of usages to return, 1 to 100. Defaults to 25.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The NextToken from the previous response, to read the next page.
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A target without an ARN, named by its type and identifier.
 * @public
 */
export interface ResourceIdentifier {
  /**
   * The type of the target.
   * @public
   */
  ResourceType: UsageTargetResourceType | undefined;

  /**
   * The target's identifier, such as a host name.
   * @public
   */
  Value: string | undefined;
}

/**
 * Where a certificate is used. Exactly one member is set.
 * @public
 */
export type UsageTarget =
  | UsageTarget.ArnMember
  | UsageTarget.ResourceIdentifierMember
  | UsageTarget.$UnknownMember;

/**
 * @public
 */
export namespace UsageTarget {
  /**
   * The ARN of the resource the certificate is attached to, such as a load balancer.
   * @public
   */
  export interface ArnMember {
    Arn: string;
    ResourceIdentifier?: never;
    $unknown?: never;
  }

  /**
   * The type and identifier of a target that has no ARN.
   * @public
   */
  export interface ResourceIdentifierMember {
    Arn?: never;
    ResourceIdentifier: ResourceIdentifier;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Arn?: never;
    ResourceIdentifier?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Arn: (value: string) => T;
    ResourceIdentifier: (value: ResourceIdentifier) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * One place where a certificate was observed in use. This is a record of what was observed, not an AWS resource.
 * @public
 */
export interface InventoryUsage {
  /**
   * The identifier of the certificate in use.
   * @public
   */
  CertificateIdentifier: string | undefined;

  /**
   * Where the certificate is used.
   * @public
   */
  Target: UsageTarget | undefined;

  /**
   * When the certificate was last observed at the target, to the second.
   * @public
   */
  LastObservedAt: Date | undefined;

  /**
   * The account that holds the target. Absent when it is not known.
   * @public
   */
  AccountId?: string | undefined;

  /**
   * The Region of the target. Absent for a global resource, such as an Amazon CloudFront distribution, and when
   * it is not known.
   * @public
   */
  Region?: string | undefined;

  /**
   * Detail about a usage that a provider reported. Absent for a usage that AWS Certificate Manager (ACM) reports.
   * @public
   */
  AgentReported?: AgentUsageDetail | undefined;
}

/**
 * @public
 */
export interface ListInventoryUsagesOutput {
  /**
   * The usages on this page, sorted by target in ascending order.
   * @public
   */
  Usages: InventoryUsage[] | undefined;

  /**
   * Pass this value as NextToken to read the next page. Absent on the last page.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * How many usages the certificate has in total, not only on this page.
   * Counted when each page is read, so it can change between pages if the inventory changes.
   * @public
   */
  TotalCount: number | undefined;

  /**
   * Whether TotalCount is exact or a lower bound.
   * @public
   */
  TotalCountRelation: TotalCountRelation | undefined;
}

/**
 * @public
 */
export interface ListTagsForCertificateRequest {
  /**
   * <p>String that contains the ARN of the ACM certificate for which you want to list the tags. This must have the following form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>
   * @public
   */
  CertificateArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForCertificateResponse {
  /**
   * <p>The key-value pairs that define the applied tags.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The ARN of the ACM resource for which to list tags.</p>
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>The tags associated with the resource.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface PutAccountConfigurationRequest {
  /**
   * <p>Specifies expiration events associated with an account.</p>
   * @public
   */
  ExpiryEvents?: ExpiryEventsConfiguration | undefined;

  /**
   * <p>Customer-chosen string used to distinguish between calls to <code>PutAccountConfiguration</code>. Idempotency tokens time out after one hour. If you call <code>PutAccountConfiguration</code> multiple times with the same unexpired idempotency token, ACM treats it as the same request and returns the original result. If you change the idempotency token for each call, ACM treats each call as a new request.</p>
   * @public
   */
  IdempotencyToken: string | undefined;
}

/**
 * Turns Certificate actions for organizations on or off. Certificate actions are the operations that act on
 * certificates and certificate authorities in the organization's member accounts. To turn them on, inventory Status
 * must be ENABLED. Turning them on starts setting up the access the service needs in every member account. Setup
 * requires AWS Organizations trusted access; if it is off, setup fails and LifecycleManagement.ProvisioningStatus is
 * FAILED.
 * @public
 */
export interface LifecycleManagement {
  /**
   * ENABLED turns Certificate actions for organizations on. DISABLED turns them off.
   * @public
   */
  Status: LifecycleManagementStatus | undefined;
}

/**
 * @public
 */
export interface PutInventoryConfigurationInput {
  /**
   * The Regions to collect from.
   * @public
   */
  RegionalScope: RegionalScope | undefined;

  /**
   * The accounts to collect from.
   * @public
   */
  AccountScope: AccountScope | undefined;

  /**
   * How many days inventory data is kept, 90 to 365. When omitted, retention is set to 90 days, even if a
   * different value is stored.
   * @public
   */
  DataRetentionDays?: number | undefined;

  /**
   * ENABLED turns collection on. DISABLED turns collection off and keeps an existing configuration.
   *
   * If the organization has an ACM plan, DISABLED instead ends the plan at the end of the billing period. Collection
   * stays on until then, and the configuration's Status stays ENABLED. To see when the plan ends, read
   * InventoryTierConfiguration.ScheduledChange with GetInventoryConfiguration. Certificate actions for organizations
   * still turn off immediately. Without a plan, DISABLED turns collection off immediately.
   *
   * DISABLED cannot create the organization's first configuration.
   * @public
   */
  Status: InventoryStatus | undefined;

  /**
   * Turns Certificate actions for organizations on or off. Certificate actions are the operations that act on
   * certificates and certificate authorities in the organization's member accounts, such as RenewMemberCertificate.
   * Omit it to keep the stored value.
   * @public
   */
  LifecycleManagement?: LifecycleManagement | undefined;

  /**
   * Certificate expiry notifications. Omit it to keep the stored setting. Set Enabled to false to turn notifications
   * off. Members you leave out of ExpiryNotification take their defaults.
   * @public
   */
  ExpiryNotification?: InventoryExpiryNotification | undefined;

  /**
   * The organization's ACM plan: Essentials or Pro. This API calls the ACM plan the inventory tier. Omit it to keep
   * the current plan. With Status ENABLED, this is the plan to subscribe to. While the organization has no plan,
   * such as on the first call, a call with Status ENABLED must name one. Otherwise, it returns ValidationException.
   * With Status DISABLED, it is ignored, and the plan ends at the end of the billing period.
   *
   * Only the organization's management account can start, change, or end the plan. A delegated administrator call
   * that would do so returns AccessDeniedException, even when its IAM policy allows the action.
   * PutInventoryConfiguration never returns the plan.
   *
   * A template or script that always sends the same plan undoes a plan set another way. For example, it changes an
   * upgrade made in the console back to the plan it sends. To leave the plan as it is, omit InventoryTier.
   * @public
   */
  InventoryTier?: InventoryTier | undefined;
}

/**
 * @public
 */
export interface PutInventoryConfigurationOutput {
  /**
   * The configuration as stored.
   * @public
   */
  Configuration: InventoryConfiguration | undefined;
}

/**
 * @public
 */
export interface RemoveTagsFromCertificateRequest {
  /**
   * <p>String that contains the ARN of the ACM Certificate with one or more tags that you want to remove. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * <p>The key-value pair that defines the tag to remove.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface RenewCertificateRequest {
  /**
   * <p>String that contains the ARN of the ACM certificate to be renewed. This must be of the form:</p> <p> <code>arn:aws:acm:region:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p> <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a>.</p>
   * @public
   */
  CertificateArn: string | undefined;
}

/**
 * @public
 */
export interface RenewMemberCertificateInput {
  /**
   * The ARN of the certificate to renew.
   * @public
   */
  CertificateArn: string | undefined;
}

/**
 * @public
 */
export interface RenewMemberCertificateOutput {}

/**
 * <p>Contains information about the domain names that you want ACM to use to send you emails that enable you to validate domain ownership.</p>
 * @public
 */
export interface DomainValidationOption {
  /**
   * <p>A fully qualified domain name (FQDN) in the certificate request.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The domain name that you want ACM to use to send you validation emails. This domain name is the suffix of the email addresses that you want ACM to use. This must be the same as the <code>DomainName</code> value or a superdomain of the <code>DomainName</code> value. For example, if you request a certificate for <code>testing.example.com</code>, you can specify <code>example.com</code> for this value. In that case, ACM sends domain validation emails to the following five addresses:</p> <ul> <li> <p>admin@example.com</p> </li> <li> <p>administrator@example.com</p> </li> <li> <p>hostmaster@example.com</p> </li> <li> <p>postmaster@example.com</p> </li> <li> <p>webmaster@example.com</p> </li> </ul>
   * @public
   */
  ValidationDomain: string | undefined;
}

/**
 * @public
 */
export interface RequestCertificateRequest {
  /**
   * <p>Fully qualified domain name (FQDN), such as www.example.com, that you want to secure with an ACM certificate. Use an asterisk (*) to create a wildcard certificate that protects several sites in the same domain. For example, *.example.com protects www.example.com, site.example.com, and images.example.com. </p> <p>In compliance with <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>, the length of the domain name (technically, the Common Name) that you provide cannot exceed 64 octets (characters), including periods. To add a longer domain name, specify it in the Subject Alternative Name field, which supports names up to 253 octets in length. </p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>The method you want to use if you are requesting a public certificate to validate that you own or control domain. You can <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-dns.html">validate with DNS</a> or <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-validate-email.html">validate with email</a>. We recommend that you use DNS validation. </p>
   * @public
   */
  ValidationMethod?: ValidationMethod | undefined;

  /**
   * <p>Additional FQDNs to be included in the Subject Alternative Name extension of the ACM certificate. For example, add the name www.example.net to a certificate for which the <code>DomainName</code> field is www.example.com if users can reach your site by using either name. The maximum number of domain names that you can add to an ACM certificate is 100. However, the initial quota is 10 domain names. If you need more than 10 names, you must request a quota increase. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-limits.html">Quotas</a>.</p> <p> The maximum length of a SAN DNS name is 253 octets. The name is made up of multiple labels separated by periods. No label can be longer than 63 octets. Consider the following examples: </p> <ul> <li> <p> <code>(63 octets).(63 octets).(63 octets).(61 octets)</code> is legal because the total length is 253 octets (63+1+63+1+63+1+61) and no label exceeds 63 octets.</p> </li> <li> <p> <code>(64 octets).(63 octets).(63 octets).(61 octets)</code> is not legal because the total length exceeds 253 octets (64+1+63+1+63+1+61) and the first label exceeds 63 octets.</p> </li> <li> <p> <code>(63 octets).(63 octets).(63 octets).(62 octets)</code> is not legal because the total length of the DNS name (63+1+63+1+63+1+62) exceeds 253 octets.</p> </li> </ul>
   * @public
   */
  SubjectAlternativeNames?: string[] | undefined;

  /**
   * <p>Customer chosen string that can be used to distinguish between calls to <code>RequestCertificate</code>. Idempotency tokens time out after one hour. Therefore, if you call <code>RequestCertificate</code> multiple times with the same idempotency token within one hour, ACM recognizes that you are requesting only one certificate and will issue only one. If you change the idempotency token for each call, ACM recognizes that you are requesting multiple certificates.</p>
   * @public
   */
  IdempotencyToken?: string | undefined;

  /**
   * <p>The domain name that you want ACM to use to send you emails so that you can validate domain ownership.</p>
   * @public
   */
  DomainValidationOptions?: DomainValidationOption[] | undefined;

  /**
   * <p>You can use this parameter to specify whether to export your certificate.</p> <p>Certificate transparency logging opt-out is no longer available. ACM records all public certificates other than Amazon N2 certificates in a certificate transparency log. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html#concept-transparency">Certificate Transparency Logging</a>.</p> <p>You can export public ACM certificates to use with Amazon Web Services services as well as outside the Amazon Web Services Cloud. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-exportable-certificates.html">Certificate Manager exportable public certificate</a>.</p>
   * @public
   */
  Options?: CertificateOptions | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the private certificate authority (CA) that will be used to issue the certificate. If you do not provide an ARN and you are trying to request a private certificate, ACM will attempt to issue a public certificate. For more information about private CAs, see the <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaWelcome.html">Amazon Web Services Private Certificate Authority</a> user guide. The ARN must have the following form: </p> <p> <code>arn:aws:acm-pca:region:account:certificate-authority/12345678-1234-1234-1234-123456789012</code> </p>
   * @public
   */
  CertificateAuthorityArn?: string | undefined;

  /**
   * <p>One or more resource tags to associate with the certificate.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Specifies the algorithm of the public and private key pair that your certificate uses to encrypt data. RSA is the default key algorithm for ACM certificates. Elliptic Curve Digital Signature Algorithm (ECDSA) keys are smaller, offering security comparable to RSA keys but with greater computing efficiency. However, ECDSA is not supported by all network clients. Some Amazon Web Services services may require RSA keys, or only support ECDSA keys of a particular size, while others allow the use of either RSA and ECDSA keys to ensure that compatibility is not broken. Check the requirements for the Amazon Web Services service where you plan to deploy your certificate. For more information about selecting an algorithm, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html#algorithms-term">Key algorithms</a>.</p> <note> <p>Algorithms supported for an ACM certificate request include: </p> <ul> <li> <p> <code>RSA_2048</code> </p> </li> <li> <p> <code>EC_prime256v1</code> </p> </li> <li> <p> <code>EC_secp384r1</code> </p> </li> </ul> <p>Other listed algorithms are for imported certificates only. </p> </note> <note> <p>When you request a private PKI certificate signed by a CA from Amazon Web Services Private CA, the specified signing algorithm family (RSA or ECDSA) must match the algorithm family of the CA's secret key.</p> </note> <p>Default: RSA_2048</p>
   * @public
   */
  KeyAlgorithm?: KeyAlgorithm | undefined;

  /**
   * <p>Identifies the Amazon Web Services service that manages the certificate issued by ACM.</p>
   * @public
   */
  ManagedBy?: CertificateManagedBy | undefined;

  /**
   * <p>The Extended Key Usage profile of the certificate. You can specify this parameter only when <code>RootHierarchyType</code> is <code>N2_AMAZON_MANAGED</code> or <code>N2_SFG2_AMAZON_MANAGED</code>. If you specify <code>CertificateUsage</code> with any other root hierarchy type, or without <code>RootHierarchyType</code>, the request fails with a <code>ValidationException</code>.</p> <ul> <li> <p> <code>CLIENT_AND_SERVER_AUTH</code> authenticates both the client and the server. Valid for both N2 root hierarchy types.</p> </li> <li> <p> <code>CLIENT_AUTH_ONLY</code> authenticates only the client. Valid only for <code>N2_AMAZON_MANAGED</code>.</p> </li> </ul> <p>Default: CLIENT_AND_SERVER_AUTH</p>
   * @public
   */
  CertificateUsage?: CertificateUsage | undefined;

  /**
   * <p>The root hierarchy from which ACM issues the certificate. Specify one of the following values to request an Amazon N2 certificate:</p> <ul> <li> <p> <code>N2_AMAZON_MANAGED</code> – An Amazon N2 certificate that chains to an Amazon N2 root. The maximum validity period, which is also the default, is 395 days.</p> </li> <li> <p> <code>N2_SFG2_AMAZON_MANAGED</code> – An Amazon N2 certificate that chains to an Amazon N2 root cross-signed by Starfield G2. The maximum validity period, which is also the default, is 98 days.</p> </li> </ul> <p>You cannot specify <code>RootHierarchyType</code> together with <code>CertificateAuthorityArn</code>.</p> <p>If you omit this parameter, ACM issues a standard public certificate. A request that specifies any value other than <code>N2_AMAZON_MANAGED</code> or <code>N2_SFG2_AMAZON_MANAGED</code> fails with a <code>ValidationException</code>.</p> <p>An Amazon N2 certificate request must specify a <code>ValidationMethod</code> of <code>DNS</code>. Amazon N2 certificates are not recorded in a certificate transparency log.</p> <p>A request for a validity period longer than the maximum fails with a <code>ValidationException</code>.</p> <note> <p>Algorithms supported for an N2 certificate request include: </p> <ul> <li> <p> <code>RSA_2048</code> </p> </li> <li> <p> <code>EC_prime256v1</code> </p> </li> <li> <p> <code>EC_secp384r1</code> </p> </li> </ul> </note>
   * @public
   */
  RootHierarchyType?: RootHierarchyType | undefined;
}

/**
 * @public
 */
export interface RequestCertificateResponse {
  /**
   * <p>String that contains the ARN of the issued certificate. This must be of the form:</p> <p> <code>arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p>
   * @public
   */
  CertificateArn?: string | undefined;
}

/**
 * @public
 */
export interface ResendValidationEmailRequest {
  /**
   * <p>String that contains the ARN of the requested certificate. The certificate ARN is generated and returned by the <a>RequestCertificate</a> action as soon as the request is made. By default, using this parameter causes email to be sent to all top-level domains you specified in the certificate request. The ARN must be of the form: </p> <p> <code>arn:aws:acm:us-east-1:123456789012:certificate/12345678-1234-1234-1234-123456789012</code> </p>
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * <p>The fully qualified domain name (FQDN) of the certificate that needs to be validated.</p>
   * @public
   */
  Domain: string | undefined;

  /**
   * <p>The base validation domain that will act as the suffix of the email addresses that are used to send the emails. This must be the same as the <code>Domain</code> value or a superdomain of the <code>Domain</code> value. For example, if you requested a certificate for <code>site.subdomain.example.com</code> and specify a <b>ValidationDomain</b> of <code>subdomain.example.com</code>, ACM sends email to the the following five addresses:</p> <ul> <li> <p>admin@subdomain.example.com</p> </li> <li> <p>administrator@subdomain.example.com</p> </li> <li> <p>hostmaster@subdomain.example.com</p> </li> <li> <p>postmaster@subdomain.example.com</p> </li> <li> <p>webmaster@subdomain.example.com</p> </li> </ul>
   * @public
   */
  ValidationDomain: string | undefined;
}

/**
 * @public
 */
export interface RestoreMemberCertificateAuthorityInput {
  /**
   * The ARN of the certificate authority to restore.
   * @public
   */
  CertificateAuthorityArn: string | undefined;
}

/**
 * @public
 */
export interface RestoreMemberCertificateAuthorityOutput {}

/**
 * @public
 */
export interface RevokeAcmeAccountRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint.</p>
   * @public
   */
  AcmeEndpointArn: string | undefined;

  /**
   * <p>The URL of the ACME account to revoke.</p>
   * @public
   */
  AccountUrl: string | undefined;
}

/**
 * @public
 */
export interface RevokeAcmeExternalAccountBindingRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME external account binding to revoke.</p>
   * @public
   */
  AcmeExternalAccountBindingArn: string | undefined;
}

/**
 * @public
 */
export interface RevokeCertificateRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the public or private certificate that will be revoked. The ARN must have the following form: </p> <p> <code>arn:aws:acm:region:account:certificate/12345678-1234-1234-1234-123456789012</code> </p>
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * <p>Specifies why you revoked the certificate.</p>
   * @public
   */
  RevocationReason: RevocationReason | undefined;
}

/**
 * @public
 */
export interface RevokeCertificateResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the public or private certificate that was revoked.</p>
   * @public
   */
  CertificateArn?: string | undefined;
}

/**
 * @public
 */
export interface RevokeMemberCertificateInput {
  /**
   * The ARN of the certificate to revoke.
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * Why the certificate is revoked.
   * @public
   */
  RevocationReason: AcmRevocationReason | undefined;
}

/**
 * @public
 */
export interface RevokeMemberCertificateOutput {
  /**
   * The ARN of the revoked certificate, as ACM returns it.
   * @public
   */
  CertificateArn?: string | undefined;
}

/**
 * @public
 */
export interface RevokeMemberIssuedCertificateInput {
  /**
   * The ARN of the certificate authority that issued the certificate.
   * @public
   */
  CertificateAuthorityArn: string | undefined;

  /**
   * The serial number of the certificate to revoke.
   * @public
   */
  CertificateSerial: string | undefined;

  /**
   * Why the certificate is revoked.
   * @public
   */
  RevocationReason: PrivateCaRevocationReason | undefined;
}

/**
 * @public
 */
export interface RevokeMemberIssuedCertificateOutput {}

/**
 * <p>Contains metadata about a certificate. Currently supports ACM certificate metadata.</p>
 * @public
 */
export type CertificateMetadata =
  | CertificateMetadata.AcmCertificateMetadataMember
  | CertificateMetadata.$UnknownMember;

/**
 * @public
 */
export namespace CertificateMetadata {
  /**
   * <p>Metadata for an ACM certificate.</p>
   * @public
   */
  export interface AcmCertificateMetadataMember {
    AcmCertificateMetadata: AcmCertificateMetadata;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    AcmCertificateMetadata?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    AcmCertificateMetadata: (value: AcmCertificateMetadata) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Defines the X.500 relative distinguished name (RDN).</p>
 * @public
 */
export interface CustomAttribute {
  /**
   * <p>Specifies the object identifier (OID) of the attribute type of the relative distinguished name (RDN).</p>
   * @public
   */
  ObjectIdentifier?: string | undefined;

  /**
   * <p>Specifies the attribute value of relative distinguished name (RDN).</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * <p>Contains X.500 distinguished name information.</p>
 * @public
 */
export interface DistinguishedName {
  /**
   * <p>The common name (CN) attribute.</p>
   * @public
   */
  CommonName?: string | undefined;

  /**
   * <p>The domain component attributes.</p>
   * @public
   */
  DomainComponents?: string[] | undefined;

  /**
   * <p>The country (C) attribute.</p>
   * @public
   */
  Country?: string | undefined;

  /**
   * <p>A list of custom attributes in the distinguished name. Each custom attribute contains an object identifier (OID) and its corresponding value.</p>
   * @public
   */
  CustomAttributes?: CustomAttribute[] | undefined;

  /**
   * <p>The distinguished name qualifier attribute.</p>
   * @public
   */
  DistinguishedNameQualifier?: string | undefined;

  /**
   * <p>The generation qualifier attribute.</p>
   * @public
   */
  GenerationQualifier?: string | undefined;

  /**
   * <p>The given name attribute.</p>
   * @public
   */
  GivenName?: string | undefined;

  /**
   * <p>The initials attribute.</p>
   * @public
   */
  Initials?: string | undefined;

  /**
   * <p>The locality (L) attribute.</p>
   * @public
   */
  Locality?: string | undefined;

  /**
   * <p>The organization (O) attribute.</p>
   * @public
   */
  Organization?: string | undefined;

  /**
   * <p>The organizational unit (OU) attribute.</p>
   * @public
   */
  OrganizationalUnit?: string | undefined;

  /**
   * <p>The pseudonym attribute.</p>
   * @public
   */
  Pseudonym?: string | undefined;

  /**
   * <p>The serial number attribute.</p>
   * @public
   */
  SerialNumber?: string | undefined;

  /**
   * <p>The state or province (ST) attribute.</p>
   * @public
   */
  State?: string | undefined;

  /**
   * <p>The surname attribute.</p>
   * @public
   */
  Surname?: string | undefined;

  /**
   * <p>The title attribute.</p>
   * @public
   */
  Title?: string | undefined;
}

/**
 * <p>Defines a custom ASN.1 X.400 <code>GeneralName</code> using an object identifier (OID) and value. For more information, see NIST's definition of <a href="https://csrc.nist.gov/glossary/term/Object_Identifier">Object Identifier (OID)</a>.</p>
 * @public
 */
export interface OtherName {
  /**
   * <p>Specifies an OID.</p>
   * @public
   */
  ObjectIdentifier?: string | undefined;

  /**
   * <p>Specifies an OID value.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * <p>Describes an ASN.1 X.400 <code>GeneralName</code> as defined in <a href="https://datatracker.ietf.org/doc/html/rfc5280">RFC 5280</a>. Only one of the following naming options should be provided.</p>
 * @public
 */
export type GeneralName =
  | GeneralName.DirectoryNameMember
  | GeneralName.DnsNameMember
  | GeneralName.IpAddressMember
  | GeneralName.OtherNameMember
  | GeneralName.RegisteredIdMember
  | GeneralName.Rfc822NameMember
  | GeneralName.UniformResourceIdentifierMember
  | GeneralName.$UnknownMember;

/**
 * @public
 */
export namespace GeneralName {
  /**
   * <p>Contains information about the certificate subject. The <code>Subject</code> field in the certificate identifies the entity that owns or controls the public key in the certificate. The entity can be a user, computer, device, or service. The <code>Subject</code> must contain an X.500 distinguished name (DN). A DN is a sequence of relative distinguished names (RDNs). The RDNs are separated by commas in the certificate.</p>
   * @public
   */
  export interface DirectoryNameMember {
    DirectoryName: DistinguishedName;
    DnsName?: never;
    IpAddress?: never;
    OtherName?: never;
    RegisteredId?: never;
    Rfc822Name?: never;
    UniformResourceIdentifier?: never;
    $unknown?: never;
  }

  /**
   * <p>Represents <code>GeneralName</code> as a DNS name.</p>
   * @public
   */
  export interface DnsNameMember {
    DirectoryName?: never;
    DnsName: string;
    IpAddress?: never;
    OtherName?: never;
    RegisteredId?: never;
    Rfc822Name?: never;
    UniformResourceIdentifier?: never;
    $unknown?: never;
  }

  /**
   * <p>Represents <code>GeneralName</code> as an IPv4 or IPv6 address.</p>
   * @public
   */
  export interface IpAddressMember {
    DirectoryName?: never;
    DnsName?: never;
    IpAddress: string;
    OtherName?: never;
    RegisteredId?: never;
    Rfc822Name?: never;
    UniformResourceIdentifier?: never;
    $unknown?: never;
  }

  /**
   * <p>Represents <code>GeneralName</code> using an <code>OtherName</code> object.</p>
   * @public
   */
  export interface OtherNameMember {
    DirectoryName?: never;
    DnsName?: never;
    IpAddress?: never;
    OtherName: OtherName;
    RegisteredId?: never;
    Rfc822Name?: never;
    UniformResourceIdentifier?: never;
    $unknown?: never;
  }

  /**
   * <p>Represents <code>GeneralName</code> as an object identifier (OID).</p>
   * @public
   */
  export interface RegisteredIdMember {
    DirectoryName?: never;
    DnsName?: never;
    IpAddress?: never;
    OtherName?: never;
    RegisteredId: string;
    Rfc822Name?: never;
    UniformResourceIdentifier?: never;
    $unknown?: never;
  }

  /**
   * <p>Represents <code>GeneralName</code> as an <a href="https://datatracker.ietf.org/doc/html/rfc822">RFC 822</a> email address.</p>
   * @public
   */
  export interface Rfc822NameMember {
    DirectoryName?: never;
    DnsName?: never;
    IpAddress?: never;
    OtherName?: never;
    RegisteredId?: never;
    Rfc822Name: string;
    UniformResourceIdentifier?: never;
    $unknown?: never;
  }

  /**
   * <p>Represents <code>GeneralName</code> as a URI.</p>
   * @public
   */
  export interface UniformResourceIdentifierMember {
    DirectoryName?: never;
    DnsName?: never;
    IpAddress?: never;
    OtherName?: never;
    RegisteredId?: never;
    Rfc822Name?: never;
    UniformResourceIdentifier: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    DirectoryName?: never;
    DnsName?: never;
    IpAddress?: never;
    OtherName?: never;
    RegisteredId?: never;
    Rfc822Name?: never;
    UniformResourceIdentifier?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    DirectoryName: (value: DistinguishedName) => T;
    DnsName: (value: string) => T;
    IpAddress: (value: string) => T;
    OtherName: (value: OtherName) => T;
    RegisteredId: (value: string) => T;
    Rfc822Name: (value: string) => T;
    UniformResourceIdentifier: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Contains X.509 certificate attributes extracted from the certificate.</p>
 * @public
 */
export interface X509Attributes {
  /**
   * <p>The distinguished name of the certificate issuer.</p>
   * @public
   */
  Issuer?: DistinguishedName | undefined;

  /**
   * <p>The distinguished name of the certificate subject.</p>
   * @public
   */
  Subject?: DistinguishedName | undefined;

  /**
   * <p>One or more domain names (subject alternative names) included in the certificate. This list contains the domain names that are bound to the public key that is contained in the certificate. The subject alternative names include the canonical domain name (CN) of the certificate and additional domain names that can be used to connect to the website. </p>
   * @public
   */
  SubjectAlternativeNames?: GeneralName[] | undefined;

  /**
   * <p>Contains a list of Extended Key Usage X.509 v3 extension objects. Each object specifies a purpose for which the certificate public key can be used and consists of a name and an object identifier (OID). </p>
   * @public
   */
  ExtendedKeyUsages?: ExtendedKeyUsageName[] | undefined;

  /**
   * <p>The algorithm that was used to generate the public-private key pair.</p>
   * @public
   */
  KeyAlgorithm?: KeyAlgorithm | undefined;

  /**
   * <p>A list of Key Usage X.509 v3 extension objects. Each object is a string value that identifies the purpose of the public key contained in the certificate. Possible extension values include DIGITAL_SIGNATURE, KEY_ENCHIPHERMENT, NON_REPUDIATION, and more.</p>
   * @public
   */
  KeyUsages?: KeyUsageName[] | undefined;

  /**
   * <p>The serial number assigned by the certificate authority.</p>
   * @public
   */
  SerialNumber?: string | undefined;

  /**
   * <p>The time after which the certificate is not valid.</p>
   * @public
   */
  NotAfter?: Date | undefined;

  /**
   * <p>The time before which the certificate is not valid.</p>
   * @public
   */
  NotBefore?: Date | undefined;
}

/**
 * <p>Contains information about a certificate returned by the <a>SearchCertificates</a> action. This structure includes the certificate ARN, X.509 attributes, and ACM metadata.</p>
 * @public
 */
export interface CertificateSearchResult {
  /**
   * <p>The Amazon Resource Name (ARN) of the certificate.</p>
   * @public
   */
  CertificateArn?: string | undefined;

  /**
   * <p>X.509 certificate attributes such as subject, issuer, and validity period.</p>
   * @public
   */
  X509Attributes?: X509Attributes | undefined;

  /**
   * <p>ACM-specific metadata about the certificate.</p>
   * @public
   */
  CertificateMetadata?: CertificateMetadata | undefined;
}

/**
 * @public
 */
export interface SearchCertificatesResponse {
  /**
   * <p>A list of certificate search results containing certificate ARNs, X.509 attributes, and ACM metadata.</p>
   * @public
   */
  Results?: CertificateSearchResult[] | undefined;

  /**
   * <p>When the list is truncated, this value is present and contains the value to use for the <code>NextToken</code> parameter in a subsequent pagination request.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * A domain name and how to match it.
 * - EQUALS matches the name exactly.
 * - IN_DOMAIN matches the name and every name under it, at label boundaries. For example, example.com matches
 *   www.example.com but not notexample.com.
 * - CONTAINS matches every name that contains the value anywhere. For example, example matches www.example.com and
 *   notexample.org.
 *
 * An asterisk is always matched literally. For example, *.example.com does not match www.example.com.
 * @public
 */
export interface DomainPredicate {
  /**
   * The domain name, 1 to 253 characters. For CONTAINS, part of a name, 3 to 253 characters: letters, digits,
   * hyphens, and dots, optionally after a leading `*.`.
   * @public
   */
  Value: string | undefined;

  /**
   * How to match the domain name.
   * @public
   */
  Match: DomainMatch | undefined;
}

/**
 * A time range that includes After and excludes Before. Set at least one of them.
 * @public
 */
export interface InventoryTimeRange {
  /**
   * The start of the range, included.
   * @public
   */
  After?: Date | undefined;

  /**
   * The end of the range, excluded. Must be later than After.
   * @public
   */
  Before?: Date | undefined;
}

/**
 * An AWS Private Certificate Authority (AWS Private CA) certificate authority ARN and how certificates relate to it.
 * ISSUED_BY matches the certificates the certificate authority issued. CA_CERTIFICATE matches the certificate
 * authority's own certificate. Both reflect the inventory as of its last update of each certificate. An ARN the
 * inventory has not collected matches nothing.
 * @public
 */
export interface PrivateCaCertificateAuthorityArnPredicate {
  /**
   * The ARN of the AWS Private CA certificate authority.
   * @public
   */
  Value: string | undefined;

  /**
   * How a matching certificate relates to the certificate authority.
   * @public
   */
  Relationship: PrivateCaCertificateAuthorityRelationship | undefined;
}

/**
 * One condition on a certificate. Set exactly one member.
 * @public
 */
export type InventoryFilterPredicate =
  | InventoryFilterPredicate.AccountIdMember
  | InventoryFilterPredicate.AcmCertificateArnMember
  | InventoryFilterPredicate.DomainMember
  | InventoryFilterPredicate.HighestFindingSeverityMember
  | InventoryFilterPredicate.IdentifierMember
  | InventoryFilterPredicate.IssuanceTypeMember
  | InventoryFilterPredicate.IssuerMember
  | InventoryFilterPredicate.IssuerWordsMember
  | InventoryFilterPredicate.KeyAlgorithmMember
  | InventoryFilterPredicate.MaterialTypeMember
  | InventoryFilterPredicate.NotAfterMember
  | InventoryFilterPredicate.PcaCertificateArnMember
  | InventoryFilterPredicate.PcaCertificateAuthorityArnMember
  | InventoryFilterPredicate.RegionMember
  | InventoryFilterPredicate.RelatedResourceTypeMember
  | InventoryFilterPredicate.SignatureAlgorithmMember
  | InventoryFilterPredicate.UsageStatusMember
  | InventoryFilterPredicate.$UnknownMember;

/**
 * @public
 */
export namespace InventoryFilterPredicate {
  /**
   * Matches one certificate by its identifier. Used alone, it looks up a single certificate.
   * @public
   */
  export interface IdentifierMember {
    Identifier: string;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches the certificate's material type.
   * @public
   */
  export interface MaterialTypeMember {
    Identifier?: never;
    MaterialType: MaterialType;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches certificates with a related resource in this account. An account outside the organization matches
   * nothing. When you combine it with Region, the account and the Region can come from different related resources.
   * @public
   */
  export interface AccountIdMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId: string;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches certificates with a related resource in this Region. When you combine it with AccountId, the account and
   * the Region can come from different related resources.
   * @public
   */
  export interface RegionMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region: string;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches the certificate's X509Details.IssuanceType, not the issuance type of a related resource.
   * @public
   */
  export interface IssuanceTypeMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType: IssuanceType;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches the certificate's key algorithm.
   * @public
   */
  export interface KeyAlgorithmMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm: InventoryKeyAlgorithm;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * IN_USE matches certificates observed in use; NOT_IN_USE matches certificates with no observed usages.
   * @public
   */
  export interface UsageStatusMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus: InventoryUsageStatus;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches the certificate's X509Details.Issuer distinguished name exactly, including case. It does not
   * match a certificate authority ARN. To match part of the name, use IssuerWords.
   * @public
   */
  export interface IssuerMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer: string;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches the certificate's DNS subject alternative names and subject common name, without regard to case.
   * @public
   */
  export interface DomainMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain: DomainPredicate;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches certificates whose NotAfter falls in the range.
   * @public
   */
  export interface NotAfterMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter: InventoryTimeRange;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches certificates with a related resource of this type. Usage targets, such as load balancers, are
   * not related resources.
   * @public
   */
  export interface RelatedResourceTypeMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType: RelatedResourceType;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches the certificate's HighestFindingSeverity. NOT_EVALUATED matches exactly the certificates whose
   * findings have not been evaluated yet.
   * @public
   */
  export interface HighestFindingSeverityMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity: CertificateHealthSeverity;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches certificates by the ARN of a related ACM certificate. It can match the certificate the ACM certificate
   * holds now, or every certificate it has held. The ARN is compared exactly, case included, as ACM reports it.
   * @public
   */
  export interface AcmCertificateArnMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn: AcmCertificateArnPredicate;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches the certificate that AWS Private Certificate Authority (AWS Private CA) issued with this certificate
   * ARN. The ARN is compared exactly, case included, as AWS Private CA reports it.
   * @public
   */
  export interface PcaCertificateArnMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn: string;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches certificates by the ARN of a related AWS Private CA certificate authority. It can match the certificates
   * the certificate authority issued, or its own certificate. The ARN is compared exactly, case included, as AWS
   * Private CA reports it.
   * @public
   */
  export interface PcaCertificateAuthorityArnMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn: PrivateCaCertificateAuthorityArnPredicate;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches certificates whose X509Details.Issuer distinguished name contains every word of the value. Words can be
   * in any order, and case does not matter.
   *
   * Words are split the same way the inventory splits the issuer name: at spaces and at punctuation, such as commas,
   * equals signs, and hyphens. Letters joined by a period, a colon, or an apostrophe stay one word, such as
   * example.com, x:y, or l'exemple. Each Chinese, Japanese, or Korean (CJK) ideograph is a separate word.
   *
   * Each word must match a whole word of the name. For example, amazon rsa and O=Amazon both match CN=Amazon RSA
   * 2048 M03,O=Amazon,C=US, but amaz does not.
   *
   * The value must hold at least one letter or digit, and at most 64 words. The IssuerWords values of one filter can
   * hold at most 512 words in total. Some characters, such as emoji, symbols, and ideographs, each count as one word
   * toward these limits. IssuerWords does not match a certificate authority ARN.
   * @public
   */
  export interface IssuerWordsMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords: string;
    SignatureAlgorithm?: never;
    $unknown?: never;
  }

  /**
   * Matches the certificate's X509Details.SignatureAlgorithm, such as SHA256WITHRSA. The value is a free string, not
   * a closed list. It is compared in uppercase as a whole value, so sha256WithRSA matches SHA256WITHRSA, but SHA256
   * matches nothing. Leading and trailing whitespace is ignored. A certificate with no recorded signature algorithm
   * matches no value.
   * @public
   */
  export interface SignatureAlgorithmMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Identifier?: never;
    MaterialType?: never;
    AccountId?: never;
    Region?: never;
    IssuanceType?: never;
    KeyAlgorithm?: never;
    UsageStatus?: never;
    Issuer?: never;
    Domain?: never;
    NotAfter?: never;
    RelatedResourceType?: never;
    HighestFindingSeverity?: never;
    AcmCertificateArn?: never;
    PcaCertificateArn?: never;
    PcaCertificateAuthorityArn?: never;
    IssuerWords?: never;
    SignatureAlgorithm?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Identifier: (value: string) => T;
    MaterialType: (value: MaterialType) => T;
    AccountId: (value: string) => T;
    Region: (value: string) => T;
    IssuanceType: (value: IssuanceType) => T;
    KeyAlgorithm: (value: InventoryKeyAlgorithm) => T;
    UsageStatus: (value: InventoryUsageStatus) => T;
    Issuer: (value: string) => T;
    Domain: (value: DomainPredicate) => T;
    NotAfter: (value: InventoryTimeRange) => T;
    RelatedResourceType: (value: RelatedResourceType) => T;
    HighestFindingSeverity: (value: CertificateHealthSeverity) => T;
    AcmCertificateArn: (value: AcmCertificateArnPredicate) => T;
    PcaCertificateArn: (value: string) => T;
    PcaCertificateAuthorityArn: (value: PrivateCaCertificateAuthorityArnPredicate) => T;
    IssuerWords: (value: string) => T;
    SignatureAlgorithm: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Counts of a certificate's open findings by severity.
 * @public
 */
export interface FindingCounts {
  /**
   * Open findings of critical severity.
   * @public
   */
  Critical: number | undefined;

  /**
   * Open findings of high severity.
   * @public
   */
  High: number | undefined;

  /**
   * Open findings of medium severity.
   * @public
   */
  Medium: number | undefined;

  /**
   * Open findings of low severity.
   * @public
   */
  Low: number | undefined;

  /**
   * Open findings of informational severity.
   * @public
   */
  Informational: number | undefined;
}

/**
 * Who or what a certificate identifies.
 * @public
 */
export interface InventoryCertificateIdentity {
  /**
   * The subject distinguished name. Absent for a certificate without a subject.
   * @public
   */
  Subject?: string | undefined;

  /**
   * The names the certificate identifies, such as its DNS subject alternative names. Holds at most the first 100
   * names. HasAdditionalIdentifiers says whether there are more. For every name, see SubjectAlternativeNames in the
   * certificate's X509Details.
   * @public
   */
  Identifiers: string[] | undefined;

  /**
   * Whether the certificate has more identifiers than are returned in Identifiers. If true, only the first 100
   * are returned. If false, Identifiers holds them all.
   * @public
   */
  HasAdditionalIdentifiers?: boolean | undefined;
}

/**
 * When a certificate is valid.
 * @public
 */
export interface ValidityWindow {
  /**
   * The start of the validity period.
   * @public
   */
  NotBefore: Date | undefined;

  /**
   * The end of the validity period.
   * @public
   */
  NotAfter: Date | undefined;
}

/**
 * Details of an X.509 certificate.
 * @public
 */
export interface InventoryX509Details {
  /**
   * The issuer distinguished name, exactly as in the certificate.
   * @public
   */
  Issuer: string | undefined;

  /**
   * The serial number. Its format is not guaranteed: compare it, but do not parse it. Its format can differ from the
   * format ACM or AWS Private CA reports for the same certificate.
   * @public
   */
  SerialNumber: string | undefined;

  /**
   * The start of the validity period.
   * @public
   */
  NotBefore: Date | undefined;

  /**
   * The end of the validity period.
   * @public
   */
  NotAfter: Date | undefined;

  /**
   * The subject alternative names.
   * @public
   */
  SubjectAlternativeNames: string[] | undefined;

  /**
   * The algorithm of the certificate's public key.
   * @public
   */
  KeyAlgorithm: InventoryKeyAlgorithm | undefined;

  /**
   * How the certificate was issued or brought into AWS.
   * @public
   */
  IssuanceType: IssuanceType | undefined;

  /**
   * The algorithm the issuer used to sign the certificate, as read from the certificate, such as SHA256WITHRSA or
   * SHA384WITHECDSA. The values are not a closed list. Certificates from any issuer can use any signature algorithm,
   * and new algorithms are added over time. Absent when the algorithm was not recorded.
   * @public
   */
  SignatureAlgorithm?: string | undefined;

  /**
   * The size of the public key in bits.
   * @public
   */
  KeySizeBits?: number | undefined;
}

/**
 * One certificate observed in the organization's accounts. This is a record of what was observed, not an AWS
 * resource.
 * @public
 */
export interface InventoryCertificate {
  /**
   * The certificate's identifier in the inventory.
   * @public
   */
  Identifier: string | undefined;

  /**
   * The kind of certificate.
   * @public
   */
  MaterialType: MaterialType | undefined;

  /**
   * When the certificate is valid.
   * @public
   */
  Validity: ValidityWindow | undefined;

  /**
   * Who or what the certificate identifies.
   * @public
   */
  Identity: InventoryCertificateIdentity | undefined;

  /**
   * How many places the certificate was observed in use, counted when the certificate was last collected. It can lag
   * the TotalCount of ListInventoryUsages. It can also differ from InUseByCount in a related ACM certificate's
   * metadata. InUseByCount is the length of the InUseBy list in ACM when the inventory last read it, not what the
   * inventory observed.
   * @public
   */
  UsageCount: number | undefined;

  /**
   * Counts of open findings by severity. Absent until findings have been evaluated for this certificate.
   * @public
   */
  FindingCounts?: FindingCounts | undefined;

  /**
   * Details of an X.509 certificate. Present when MaterialType is X509_CERTIFICATE.
   * @public
   */
  X509Details?: InventoryX509Details | undefined;

  /**
   * The certificate's health. CRITICAL to INFORMATIONAL is the highest severity among the open findings of the
   * series in which the certificate is a current certificate. HEALTHY means rules apply and none has an open
   * finding. NOT_APPLICABLE means no rule applies to the certificate. NOT_EVALUATED means its findings have not been
   * evaluated yet. SearchInventory returns it for every certificate.
   * @public
   */
  HighestFindingSeverity?: CertificateHealthSeverity | undefined;

  /**
   * How many related resources the certificate has. These are the ACM certificates, AWS Private Certificate
   * Authority (AWS Private CA) certificates, and AWS Private CA certificate authorities that
   * ListInventoryRelatedResources lists for it. It is a whole number, 0 or more, with no upper bound. 0 means the
   * certificate has none. It is counted each time the inventory updates the certificate, so it can lag the
   * TotalCount of ListInventoryRelatedResources until the next update. Absent when it has not been counted for this
   * certificate.
   * @public
   */
  RelatedResourceCount?: number | undefined;
}

/**
 * @public
 */
export interface SearchInventoryOutput {
  /**
   * The certificates on this page, in the requested order.
   * @public
   */
  Certificates: InventoryCertificate[] | undefined;

  /**
   * Pass this value as NextToken to read the next page. Absent on the last page.
   * @public
   */
  NextToken?: string | undefined;

  /**
   * How many certificates match the filter in total, not only on this page.
   * Counted when each page is read, so it can change between pages if the inventory changes.
   * @public
   */
  TotalCount: number | undefined;

  /**
   * Whether TotalCount is exact or a lower bound.
   * @public
   */
  TotalCountRelation: TotalCountRelation | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The ARN of the ACM resource to which the tag is to be applied.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>The key-value pair that defines the tag to apply.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * <p>The ARN of the ACM resource from which the tag is to be removed.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>The key of each tag to remove.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateAcmeDomainValidationRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME domain validation to update.</p>
   * @public
   */
  AcmeDomainValidationArn: string | undefined;

  /**
   * <p>The updated prevalidation options.</p>
   * @public
   */
  PrevalidationOptions?: PrevalidationOptions | undefined;
}

/**
 * @public
 */
export interface UpdateAcmeEndpointRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the ACME endpoint to update.</p>
   * @public
   */
  AcmeEndpointArn: string | undefined;

  /**
   * <p>The updated authorization behavior.</p>
   * @public
   */
  AuthorizationBehavior?: AcmeAuthorizationBehavior | undefined;

  /**
   * <p>The updated contact requirement.</p>
   * @public
   */
  Contact?: AcmeContact | undefined;

  /**
   * <p>The updated certificate authority configuration.</p>
   * @public
   */
  CertificateAuthority?: CertificateAuthority | undefined;
}

/**
 * @public
 */
export interface UpdateCertificateOptionsRequest {
  /**
   * <p>ARN of the requested certificate to update. This must be of the form:</p> <p> <code>arn:aws:acm:us-east-1:<i>account</i>:certificate/<i>12345678-1234-1234-1234-123456789012</i> </code> </p>
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * <p>Use to update the options for your certificate. Currently, you can change the domain validation method or specify whether to export your certificate. For more information about migrating from email to DNS validation, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/email-to-dns-migration.html">Migrate from email to DNS validation</a>.</p>
   * @public
   */
  Options: CertificateOptions | undefined;
}

/**
 * Whether issued certificates name the CRL distribution point, as in the CrlDistributionPointExtensionConfiguration
 * type of AWS Private Certificate Authority (AWS Private CA).
 * @public
 */
export interface PrivateCaCrlDistributionPointExtensionConfiguration {
  /**
   * When true, certificates the certificate authority issues leave out the CRL distribution point extension.
   * @public
   */
  OmitExtension: boolean | undefined;
}

/**
 * A certificate authority's certificate revocation list (CRL), as in the CrlConfiguration type of AWS Private
 * Certificate Authority (AWS Private CA). For details, see CrlConfiguration in the AWS Private CA API Reference. AWS
 * Private CA writes CRLs to the Amazon S3 bucket named by S3BucketName in its own CrlConfiguration, which you set with
 * AWS Private CA in the member account.
 * @public
 */
export interface PrivateCaCrlConfiguration {
  /**
   * Whether the certificate authority publishes a CRL.
   * @public
   */
  Enabled: boolean | undefined;

  /**
   * How many days a published CRL is valid, 1 to 5,000.
   * @public
   */
  ExpirationInDays?: number | undefined;

  /**
   * A DNS name that certificates name as the CRL distribution point in place of the Amazon S3 bucket's name.
   * @public
   */
  CustomCname?: string | undefined;

  /**
   * Who can read the CRL object in the Amazon S3 bucket.
   * @public
   */
  S3ObjectAcl?: PrivateCaS3ObjectAcl | undefined;

  /**
   * Whether certificates the certificate authority issues name the CRL distribution point.
   * @public
   */
  CrlDistributionPointExtensionConfiguration?: PrivateCaCrlDistributionPointExtensionConfiguration | undefined;

  /**
   * Whether the certificate authority publishes one complete CRL or partitioned CRLs.
   * @public
   */
  CrlType?: PrivateCaCrlType | undefined;

  /**
   * The path of the CRL in the Amazon S3 bucket.
   * @public
   */
  CustomPath?: string | undefined;
}

/**
 * A certificate authority's Online Certificate Status Protocol (OCSP) support, as in the OcspConfiguration type of AWS
 * Private Certificate Authority (AWS Private CA). For details, see OcspConfiguration in the AWS Private CA API
 * Reference.
 * @public
 */
export interface PrivateCaOcspConfiguration {
  /**
   * Whether the certificate authority answers OCSP requests.
   * @public
   */
  Enabled: boolean | undefined;

  /**
   * A DNS name that certificates name as the OCSP responder in place of the AWS Private CA endpoint.
   * @public
   */
  OcspCustomCname?: string | undefined;
}

/**
 * How a certificate authority publishes revocation information, as in the RevocationConfiguration type of AWS
 * Private Certificate Authority (AWS Private CA). For details, see RevocationConfiguration in the AWS Private CA API
 * Reference.
 * @public
 */
export interface PrivateCaRevocationConfiguration {
  /**
   * The certificate revocation list (CRL) the certificate authority maintains, if any.
   * @public
   */
  CrlConfiguration?: PrivateCaCrlConfiguration | undefined;

  /**
   * The Online Certificate Status Protocol (OCSP) support the certificate authority provides, if any.
   * @public
   */
  OcspConfiguration?: PrivateCaOcspConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateMemberCertificateAuthorityInput {
  /**
   * The ARN of the certificate authority to update.
   * @public
   */
  CertificateAuthorityArn: string | undefined;

  /**
   * The status to set. If you omit it, the status is unchanged. AWS Private Certificate Authority (AWS Private CA)
   * decides which values it accepts; see UpdateCertificateAuthority in the AWS Private CA API Reference.
   * @public
   */
  Status?: PrivateCaCertificateAuthorityStatus | undefined;

  /**
   * The revocation configuration to set. If you omit it, the configuration is unchanged.
   * @public
   */
  RevocationConfiguration?: PrivateCaRevocationConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateMemberCertificateAuthorityOutput {}

/**
 * @public
 */
export interface UpdateMemberCertificateOptionsInput {
  /**
   * The ARN of the certificate to update.
   * @public
   */
  CertificateArn: string | undefined;

  /**
   * The options to set. Set at least one. An option you omit is not sent to ACM, so it is unchanged.
   * @public
   */
  Options: AcmCertificateOptions | undefined;
}

/**
 * @public
 */
export interface UpdateMemberCertificateOptionsOutput {}

/**
 * <p>A filter statement used to search for certificates. Can contain AND, OR, NOT logical operators or a single filter.</p>
 * @public
 */
export type CertificateFilterStatement =
  | CertificateFilterStatement.AndMember
  | CertificateFilterStatement.FilterMember
  | CertificateFilterStatement.NotMember
  | CertificateFilterStatement.OrMember
  | CertificateFilterStatement.$UnknownMember;

/**
 * @public
 */
export namespace CertificateFilterStatement {
  /**
   * <p>A list of filter statements that must all be true.</p>
   * @public
   */
  export interface AndMember {
    And: CertificateFilterStatement[];
    Or?: never;
    Not?: never;
    Filter?: never;
    $unknown?: never;
  }

  /**
   * <p>A list of filter statements where at least one must be true.</p>
   * @public
   */
  export interface OrMember {
    And?: never;
    Or: CertificateFilterStatement[];
    Not?: never;
    Filter?: never;
    $unknown?: never;
  }

  /**
   * <p>A filter statement that must not be true.</p>
   * @public
   */
  export interface NotMember {
    And?: never;
    Or?: never;
    Not: CertificateFilterStatement;
    Filter?: never;
    $unknown?: never;
  }

  /**
   * <p>A single certificate filter.</p>
   * @public
   */
  export interface FilterMember {
    And?: never;
    Or?: never;
    Not?: never;
    Filter: CertificateFilter;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    And?: never;
    Or?: never;
    Not?: never;
    Filter?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    And: (value: CertificateFilterStatement[]) => T;
    Or: (value: CertificateFilterStatement[]) => T;
    Not: (value: CertificateFilterStatement) => T;
    Filter: (value: CertificateFilter) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A filter: one predicate, or And, Or, or Not over other statements. Set exactly one member. An And or Or list holds 1
 * to 15 statements. Statements nest at most 3 levels deep, and a filter holds at most 20 predicates in total. The
 * request's Filter is level 1. Each statement inside an And, Or, or Not is one level deeper. For example, an And of
 * Not statements that each hold a predicate is 3 levels deep.
 * @public
 */
export type InventoryFilterStatement =
  | InventoryFilterStatement.AndMember
  | InventoryFilterStatement.FilterMember
  | InventoryFilterStatement.NotMember
  | InventoryFilterStatement.OrMember
  | InventoryFilterStatement.$UnknownMember;

/**
 * @public
 */
export namespace InventoryFilterStatement {
  /**
   * Matches certificates that match every statement.
   * @public
   */
  export interface AndMember {
    And: InventoryFilterStatement[];
    Or?: never;
    Not?: never;
    Filter?: never;
    $unknown?: never;
  }

  /**
   * Matches certificates that match at least one statement.
   * @public
   */
  export interface OrMember {
    And?: never;
    Or: InventoryFilterStatement[];
    Not?: never;
    Filter?: never;
    $unknown?: never;
  }

  /**
   * Matches certificates that do not match the statement.
   * @public
   */
  export interface NotMember {
    And?: never;
    Or?: never;
    Not: InventoryFilterStatement;
    Filter?: never;
    $unknown?: never;
  }

  /**
   * Matches certificates that match the predicate.
   * @public
   */
  export interface FilterMember {
    And?: never;
    Or?: never;
    Not?: never;
    Filter: InventoryFilterPredicate;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    And?: never;
    Or?: never;
    Not?: never;
    Filter?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    And: (value: InventoryFilterStatement[]) => T;
    Or: (value: InventoryFilterStatement[]) => T;
    Not: (value: InventoryFilterStatement) => T;
    Filter: (value: InventoryFilterPredicate) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface SearchCertificatesRequest {
  /**
   * <p>A filter statement that defines the search criteria. You can combine multiple filters using AND, OR, and NOT logical operators to create complex queries.</p>
   * @public
   */
  FilterStatement?: CertificateFilterStatement | undefined;

  /**
   * <p>The maximum number of results to return in the response. Default is 100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Use this parameter only when paginating results and only in a subsequent request after you receive a response with truncated results. Set it to the value of <code>NextToken</code> from the response you just received.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Specifies the field to sort results by. Valid values are CREATED_AT, NOT_AFTER, STATUS, RENEWAL_STATUS, EXPORTED, IN_USE, NOT_BEFORE, KEY_ALGORITHM, TYPE, CERTIFICATE_ARN, COMMON_NAME, REVOKED_AT, RENEWAL_ELIGIBILITY, ISSUED_AT, MANAGED_BY, EXPORT_OPTION, VALIDATION_METHOD, and IMPORTED_AT.</p>
   * @public
   */
  SortBy?: SearchCertificatesSortBy | undefined;

  /**
   * <p>Specifies the order of sorted results. Valid values are ASCENDING or DESCENDING.</p>
   * @public
   */
  SortOrder?: SearchCertificatesSortOrder | undefined;
}

/**
 * @public
 */
export interface SearchInventoryInput {
  /**
   * Which certificates to return. Omit it to return every certificate.
   * @public
   */
  Filter?: InventoryFilterStatement | undefined;

  /**
   * The field to sort by. Defaults to NOT_AFTER.
   * @public
   */
  SortBy?: SortField | undefined;

  /**
   * The sort direction. Defaults to DESCENDING.
   * @public
   */
  SortOrder?: InventorySortOrder | undefined;

  /**
   * The maximum number of certificates to return, 1 to 100. Defaults to 25.
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The NextToken from the previous response, to read the next page.
   * @public
   */
  NextToken?: string | undefined;
}
