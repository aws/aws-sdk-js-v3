// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const RepositoryType = {
  FREE: "FREE",
  PREMIUM: "PREMIUM",
} as const;
/**
 * @public
 */
export type RepositoryType = (typeof RepositoryType)[keyof typeof RepositoryType];

/**
 * @public
 * @enum
 */
export const RepositoryBadge = {
  CIS: "CIS",
  FIPS: "FIPS",
  SBOM: "SBOM",
  SIGNED: "SIGNED",
  STIG: "STIG",
} as const;
/**
 * @public
 */
export type RepositoryBadge = (typeof RepositoryBadge)[keyof typeof RepositoryBadge];

/**
 * @public
 * @enum
 */
export const LayerFailureCode = {
  InvalidLayerDigest: "InvalidLayerDigest",
  MissingLayerDigest: "MissingLayerDigest",
} as const;
/**
 * @public
 */
export type LayerFailureCode = (typeof LayerFailureCode)[keyof typeof LayerFailureCode];

/**
 * @public
 * @enum
 */
export const LayerAvailability = {
  AVAILABLE: "AVAILABLE",
  UNAVAILABLE: "UNAVAILABLE",
} as const;
/**
 * @public
 */
export type LayerAvailability = (typeof LayerAvailability)[keyof typeof LayerAvailability];

/**
 * @public
 * @enum
 */
export const ImageFailureCode = {
  ImageNotEligibleForDeletion: "ImageNotEligibleForDeletion",
  ImageNotFound: "ImageNotFound",
  ImageReferencedByManifestList: "ImageReferencedByManifestList",
  ImageTagDoesNotMatchDigest: "ImageTagDoesNotMatchDigest",
  InvalidImageDigest: "InvalidImageDigest",
  InvalidImageTag: "InvalidImageTag",
  KmsError: "KmsError",
  MissingDigestAndTag: "MissingDigestAndTag",
} as const;
/**
 * @public
 */
export type ImageFailureCode = (typeof ImageFailureCode)[keyof typeof ImageFailureCode];

/**
 * @public
 * @enum
 */
export const RepositoryCategory = {
  AI_ML: "AI_ML",
  APPLICATION_RUNTIMES: "APPLICATION_RUNTIMES",
  BASE_IMAGES: "BASE_IMAGES",
  CI_CD_TOOLS: "CI_CD_TOOLS",
  DATABASES: "DATABASES",
  KUBERNETES_EXTENSIONS: "KUBERNETES_EXTENSIONS",
  MONITORING: "MONITORING",
  NETWORKING: "NETWORKING",
  SECURITY: "SECURITY",
  STREAMING: "STREAMING",
  WEB_SERVERS: "WEB_SERVERS",
} as const;
/**
 * @public
 */
export type RepositoryCategory = (typeof RepositoryCategory)[keyof typeof RepositoryCategory];

/**
 * @public
 * @enum
 */
export const RepositoryArtifactType = {
  HELM: "HELM",
  IMAGE: "IMAGE",
} as const;
/**
 * @public
 */
export type RepositoryArtifactType = (typeof RepositoryArtifactType)[keyof typeof RepositoryArtifactType];

/**
 * @public
 * @enum
 */
export const RepositoryState = {
  AVAILABLE: "AVAILABLE",
  DRAFT: "DRAFT",
  HIDDEN: "HIDDEN",
} as const;
/**
 * @public
 */
export type RepositoryState = (typeof RepositoryState)[keyof typeof RepositoryState];

/**
 * @public
 * @enum
 */
export const ImageStatus = {
  ACTIVE: "ACTIVE",
  DEPRECATED: "DEPRECATED",
} as const;
/**
 * @public
 */
export type ImageStatus = (typeof ImageStatus)[keyof typeof ImageStatus];

/**
 * @public
 * @enum
 */
export const FindingSeverity = {
  CRITICAL: "CRITICAL",
  HIGH: "HIGH",
  INFORMATIONAL: "INFORMATIONAL",
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  UNDEFINED: "UNDEFINED",
} as const;
/**
 * @public
 */
export type FindingSeverity = (typeof FindingSeverity)[keyof typeof FindingSeverity];

/**
 * @public
 * @enum
 */
export const ScanStatus = {
  ACTIVE: "ACTIVE",
  COMPLETE: "COMPLETE",
  FAILED: "FAILED",
  FINDINGS_UNAVAILABLE: "FINDINGS_UNAVAILABLE",
  PENDING: "PENDING",
  SCAN_ELIGIBILITY_EXPIRED: "SCAN_ELIGIBILITY_EXPIRED",
  UNSUPPORTED_IMAGE: "UNSUPPORTED_IMAGE",
} as const;
/**
 * @public
 */
export type ScanStatus = (typeof ScanStatus)[keyof typeof ScanStatus];

/**
 * @public
 * @enum
 */
export const RegistryAliasStatus = {
  ACTIVE: "ACTIVE",
  PENDING: "PENDING",
  REJECTED: "REJECTED",
} as const;
/**
 * @public
 */
export type RegistryAliasStatus = (typeof RegistryAliasStatus)[keyof typeof RegistryAliasStatus];

/**
 * @public
 * @enum
 */
export const RegistryPremiumStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type RegistryPremiumStatus = (typeof RegistryPremiumStatus)[keyof typeof RegistryPremiumStatus];

/**
 * @public
 * @enum
 */
export const PublisherReportGranularity = {
  MONTHLY: "MONTHLY",
  WEEKLY: "WEEKLY",
} as const;
/**
 * @public
 */
export type PublisherReportGranularity = (typeof PublisherReportGranularity)[keyof typeof PublisherReportGranularity];

/**
 * @public
 * @enum
 */
export const PublisherReportType = {
  SUMMARY: "SUMMARY",
  TRENDS: "TRENDS",
} as const;
/**
 * @public
 */
export type PublisherReportType = (typeof PublisherReportType)[keyof typeof PublisherReportType];
