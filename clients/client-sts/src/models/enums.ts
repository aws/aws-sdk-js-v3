// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const WebIdentityTokenSubjectModeType = {
  AWS_IDENTITY: "AWSIdentity",
  ORIGIN_IDENTITY: "OriginIdentity",
} as const;
/**
 * @public
 */
export type WebIdentityTokenSubjectModeType =
  (typeof WebIdentityTokenSubjectModeType)[keyof typeof WebIdentityTokenSubjectModeType];

/**
 * @public
 * @enum
 */
export const WebIdentityTokenTypeType = {
  AWS_IDENTITY: "AWSIdentity",
  JWT_SVID: "JWT_SVID",
} as const;
/**
 * @public
 */
export type WebIdentityTokenTypeType = (typeof WebIdentityTokenTypeType)[keyof typeof WebIdentityTokenTypeType];

/**
 * @public
 * @enum
 */
export const InvalidAttestationDocumentReason = {
  CANNOT_PARSE: "cannotParse",
  DUPLICATE_KEY: "duplicateKey",
  INVALID_KEY: "invalidKey",
  INVALID_VALUE: "invalidValue",
  PROVIDER_NOT_FOUND: "providerNotFound",
  TOO_LARGE: "tooLarge",
  UNEXPECTED_ATTESTATION: "unexpectedAttestation",
  UNRESOLVED_TEMPLATE_VARIABLE: "unresolvedTemplateVariable",
} as const;
/**
 * @public
 */
export type InvalidAttestationDocumentReason =
  (typeof InvalidAttestationDocumentReason)[keyof typeof InvalidAttestationDocumentReason];

/**
 * @public
 * @enum
 */
export const InvalidWorkloadIdentityConfigurationReason = {
  CASE_ONLY_DUPLICATE_TAG_KEYS: "caseOnlyDuplicateTagKeys",
  IDENTIFIER_TOO_LARGE: "identifierTooLarge",
  UNRENDERABLE_TEMPLATE: "unrenderableTemplate",
  UNSUPPORTED_TAG_KEY_CHARACTERS: "unsupportedTagKeyCharacters",
} as const;
/**
 * @public
 */
export type InvalidWorkloadIdentityConfigurationReason =
  (typeof InvalidWorkloadIdentityConfigurationReason)[keyof typeof InvalidWorkloadIdentityConfigurationReason];
