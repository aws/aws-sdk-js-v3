// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const ConnectionType = {
  OPPORTUNITY_COLLABORATION: "OPPORTUNITY_COLLABORATION",
  SUBSIDIARY: "SUBSIDIARY",
} as const;
/**
 * @public
 */
export type ConnectionType = (typeof ConnectionType)[keyof typeof ConnectionType];

/**
 * @public
 * @enum
 */
export const ConnectionTypeStatus = {
  ACTIVE: "ACTIVE",
  CANCELED: "CANCELED",
} as const;
/**
 * @public
 */
export type ConnectionTypeStatus = (typeof ConnectionTypeStatus)[keyof typeof ConnectionTypeStatus];

/**
 * @public
 * @enum
 */
export const AccessDeniedExceptionReason = {
  ACCESS_DENIED: "ACCESS_DENIED",
  INCOMPATIBLE_BENEFIT_AWS_PARTNER_STATE: "INCOMPATIBLE_BENEFIT_AWS_PARTNER_STATE",
  INCOMPATIBLE_PARTNER_STATE: "INCOMPATIBLE_PARTNER_STATE",
} as const;
/**
 * @public
 */
export type AccessDeniedExceptionReason =
  (typeof AccessDeniedExceptionReason)[keyof typeof AccessDeniedExceptionReason];

/**
 * @public
 * @enum
 */
export const ConflictExceptionReason = {
  ACCOUNT_ALREADY_VERIFIED: "ACCOUNT_ALREADY_VERIFIED",
  CONFLICT_CLIENT_TOKEN: "CONFLICT_CLIENT_TOKEN",
  DUPLICATE_BUSINESS_PLAN_NAME: "DUPLICATE_BUSINESS_PLAN_NAME",
  DUPLICATE_CONNECTION: "DUPLICATE_CONNECTION",
  DUPLICATE_CONNECTION_INVITATION: "DUPLICATE_CONNECTION_INVITATION",
  DUPLICATE_METRIC_NAME: "DUPLICATE_METRIC_NAME",
  DUPLICATE_PARTNER: "DUPLICATE_PARTNER",
  INCOMPATIBLE_BUSINESS_PLAN_LINKED_ITEM: "INCOMPATIBLE_BUSINESS_PLAN_LINKED_ITEM",
  INCOMPATIBLE_BUSINESS_PLAN_STATE: "INCOMPATIBLE_BUSINESS_PLAN_STATE",
  INCOMPATIBLE_CONNECTION_INVITATION_RECEIVER: "INCOMPATIBLE_CONNECTION_INVITATION_RECEIVER",
  INCOMPATIBLE_CONNECTION_INVITATION_STATE: "INCOMPATIBLE_CONNECTION_INVITATION_STATE",
  INCOMPATIBLE_CONNECTION_PREFERENCES_REVISION: "INCOMPATIBLE_CONNECTION_PREFERENCES_REVISION",
  INCOMPATIBLE_CONNECTION_STATE: "INCOMPATIBLE_CONNECTION_STATE",
  INCOMPATIBLE_PARTNER_PROFILE_TASK_STATE: "INCOMPATIBLE_PARTNER_PROFILE_TASK_STATE",
  INCOMPATIBLE_PROFILE_STATE: "INCOMPATIBLE_PROFILE_STATE",
  INCOMPATIBLE_QUALIFICATIONS_ASSOCIATION_TASK_STATE: "INCOMPATIBLE_QUALIFICATIONS_ASSOCIATION_TASK_STATE",
  INCOMPATIBLE_TASK_STATE: "INCOMPATIBLE_TASK_STATE",
  VERIFICATION_ALREADY_IN_PROGRESS: "VERIFICATION_ALREADY_IN_PROGRESS",
} as const;
/**
 * @public
 */
export type ConflictExceptionReason = (typeof ConflictExceptionReason)[keyof typeof ConflictExceptionReason];

/**
 * @public
 * @enum
 */
export const ResourceNotFoundExceptionReason = {
  BUSINESS_PLAN_ATTACHMENT_IMPORT_TASK_NOT_FOUND: "BUSINESS_PLAN_ATTACHMENT_IMPORT_TASK_NOT_FOUND",
  BUSINESS_PLAN_ATTACHMENT_NOT_FOUND: "BUSINESS_PLAN_ATTACHMENT_NOT_FOUND",
  BUSINESS_PLAN_ITEM_NOT_FOUND: "BUSINESS_PLAN_ITEM_NOT_FOUND",
  BUSINESS_PLAN_NOT_FOUND: "BUSINESS_PLAN_NOT_FOUND",
  BUSINESS_PLAN_SUBMISSION_TASK_NOT_FOUND: "BUSINESS_PLAN_SUBMISSION_TASK_NOT_FOUND",
  CONNECTION_INVITATION_NOT_FOUND: "CONNECTION_INVITATION_NOT_FOUND",
  CONNECTION_NOT_FOUND: "CONNECTION_NOT_FOUND",
  PARTNER_DOMAIN_NOT_FOUND: "PARTNER_DOMAIN_NOT_FOUND",
  PARTNER_NOT_FOUND: "PARTNER_NOT_FOUND",
  PARTNER_PROFILE_NOT_FOUND: "PARTNER_PROFILE_NOT_FOUND",
  PARTNER_PROFILE_TASK_NOT_FOUND: "PARTNER_PROFILE_TASK_NOT_FOUND",
  QUALIFICATIONS_ASSOCIATION_TASK_NOT_FOUND: "QUALIFICATIONS_ASSOCIATION_TASK_NOT_FOUND",
  QUALIFICATIONS_DISASSOCIATION_TASK_NOT_FOUND: "QUALIFICATIONS_DISASSOCIATION_TASK_NOT_FOUND",
  RECEIVER_PROFILE_NOT_FOUND: "RECEIVER_PROFILE_NOT_FOUND",
  SENDER_PROFILE_NOT_FOUND: "SENDER_PROFILE_NOT_FOUND",
  VERIFICATION_NOT_FOUND: "VERIFICATION_NOT_FOUND",
} as const;
/**
 * @public
 */
export type ResourceNotFoundExceptionReason =
  (typeof ResourceNotFoundExceptionReason)[keyof typeof ResourceNotFoundExceptionReason];

/**
 * @public
 * @enum
 */
export const ServiceQuotaExceededExceptionReason = {
  LIMIT_EXCEEDED_NUMBER_OF_ACTIVE_CONNECTION: "LIMIT_EXCEEDED_NUMBER_OF_ACTIVE_CONNECTION",
  LIMIT_EXCEEDED_NUMBER_OF_ATTACHMENT_PER_BUSINESS_PLAN: "LIMIT_EXCEEDED_NUMBER_OF_ATTACHMENT_PER_BUSINESS_PLAN",
  LIMIT_EXCEEDED_NUMBER_OF_BUSINESS_PLAN_PER_YEAR: "LIMIT_EXCEEDED_NUMBER_OF_BUSINESS_PLAN_PER_YEAR",
  LIMIT_EXCEEDED_NUMBER_OF_CONNECTION_INVITATION_PER_DAY: "LIMIT_EXCEEDED_NUMBER_OF_CONNECTION_INVITATION_PER_DAY",
  LIMIT_EXCEEDED_NUMBER_OF_DOMAIN: "LIMIT_EXCEEDED_NUMBER_OF_DOMAIN",
  LIMIT_EXCEEDED_NUMBER_OF_EMAIL: "LIMIT_EXCEEDED_NUMBER_OF_EMAIL",
  LIMIT_EXCEEDED_NUMBER_OF_ITEM_PER_BUSINESS_PLAN: "LIMIT_EXCEEDED_NUMBER_OF_ITEM_PER_BUSINESS_PLAN",
  LIMIT_EXCEEDED_NUMBER_OF_OPEN_CONNECTION_INVITATION: "LIMIT_EXCEEDED_NUMBER_OF_OPEN_CONNECTION_INVITATION",
  LIMIT_EXCEEDED_NUMBER_OF_PROFILE_UPDATE_PER_DAY: "LIMIT_EXCEEDED_NUMBER_OF_PROFILE_UPDATE_PER_DAY",
  LIMIT_EXCEEDED_NUMBER_OF_PROFILE_VISIBILITY_UPDATE_PER_DAY: "LIMIT_EXCEEDED_NUMBER_OF_PROFILE_VISIBILITY_UPDATE_PER_DAY",
} as const;
/**
 * @public
 */
export type ServiceQuotaExceededExceptionReason =
  (typeof ServiceQuotaExceededExceptionReason)[keyof typeof ServiceQuotaExceededExceptionReason];

/**
 * @public
 * @enum
 */
export const BusinessValidationCode = {
  INCOMPATIBLE_ANALYSIS_DOCUMENT: "INCOMPATIBLE_ANALYSIS_DOCUMENT",
  INCOMPATIBLE_ASSOCIATION_RESOURCE: "INCOMPATIBLE_ASSOCIATION_RESOURCE",
  INCOMPATIBLE_BUSINESS_PLAN_ASSOCIATION: "INCOMPATIBLE_BUSINESS_PLAN_ASSOCIATION",
  INCOMPATIBLE_BUSINESS_PLAN_DATE: "INCOMPATIBLE_BUSINESS_PLAN_DATE",
  INCOMPATIBLE_BUSINESS_PLAN_ITEM: "INCOMPATIBLE_BUSINESS_PLAN_ITEM",
  INCOMPATIBLE_BUSINESS_PLAN_LINKED_ITEM: "INCOMPATIBLE_BUSINESS_PLAN_LINKED_ITEM",
  INCOMPATIBLE_BUSINESS_PLAN_PARENT_ITEM: "INCOMPATIBLE_BUSINESS_PLAN_PARENT_ITEM",
  INCOMPATIBLE_CATALOG: "INCOMPATIBLE_CATALOG",
  INCOMPATIBLE_CONNECTION_INVITATION_REQUEST: "INCOMPATIBLE_CONNECTION_INVITATION_REQUEST",
  INCOMPATIBLE_DOMAIN: "INCOMPATIBLE_DOMAIN",
  INCOMPATIBLE_IDENTITY_VERIFICATION_STATUS: "INCOMPATIBLE_IDENTITY_VERIFICATION_STATUS",
  INCOMPATIBLE_KNOW_YOUR_BUSINESS_STATUS: "INCOMPATIBLE_KNOW_YOUR_BUSINESS_STATUS",
  INCOMPATIBLE_LEGAL_NAME: "INCOMPATIBLE_LEGAL_NAME",
  INCOMPATIBLE_LOCATION: "INCOMPATIBLE_LOCATION",
  INCOMPATIBLE_PRIMARY_PARTNER: "INCOMPATIBLE_PRIMARY_PARTNER",
  INCOMPATIBLE_SUBSIDIARY_AUTHORIZATION: "INCOMPATIBLE_SUBSIDIARY_AUTHORIZATION",
  INCOMPATIBLE_SUBSIDIARY_CONNECTION: "INCOMPATIBLE_SUBSIDIARY_CONNECTION",
  INELIGIBLE_ACCOUNT_TIER: "INELIGIBLE_ACCOUNT_TIER",
  INTERNAL_PROCESSING_ERROR: "INTERNAL_PROCESSING_ERROR",
  INVALID_ACCOUNT_LINKING_STATUS: "INVALID_ACCOUNT_LINKING_STATUS",
  INVALID_ACCOUNT_STATE: "INVALID_ACCOUNT_STATE",
  INVALID_VALUE: "INVALID_VALUE",
  MISSING_ACTIVE_SUBSIDIARY_CONNECTION: "MISSING_ACTIVE_SUBSIDIARY_CONNECTION",
  QUALIFICATIONS_ASSOCIATION_EXISTS: "QUALIFICATIONS_ASSOCIATION_EXISTS",
  QUALIFICATIONS_ASSOCIATION_LIMIT_EXCEEDED: "QUALIFICATIONS_ASSOCIATION_LIMIT_EXCEEDED",
  QUALIFICATIONS_ASSOCIATION_NOT_FOUND: "QUALIFICATIONS_ASSOCIATION_NOT_FOUND",
  REWORK_NEEDED: "REWORK_NEEDED",
} as const;
/**
 * @public
 */
export type BusinessValidationCode = (typeof BusinessValidationCode)[keyof typeof BusinessValidationCode];

/**
 * @public
 * @enum
 */
export const FieldValidationCode = {
  ACTION_NOT_PERMITTED: "ACTION_NOT_PERMITTED",
  DUPLICATE_VALUE: "DUPLICATE_VALUE",
  INVALID_DATE_RANGE: "INVALID_DATE_RANGE",
  INVALID_ENUM_VALUE: "INVALID_ENUM_VALUE",
  INVALID_STRING_FORMAT: "INVALID_STRING_FORMAT",
  INVALID_VALUE: "INVALID_VALUE",
  REQUIRED_FIELD_MISSING: "REQUIRED_FIELD_MISSING",
  TOO_MANY_VALUES: "TOO_MANY_VALUES",
} as const;
/**
 * @public
 */
export type FieldValidationCode = (typeof FieldValidationCode)[keyof typeof FieldValidationCode];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  BUSINESS_VALIDATION_FAILED: "BUSINESS_VALIDATION_FAILED",
  REQUEST_VALIDATION_FAILED: "REQUEST_VALIDATION_FAILED",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const AccessType = {
  ALLOW_ALL: "ALLOW_ALL",
  ALLOW_BY_DEFAULT_DENY_SOME: "ALLOW_BY_DEFAULT_DENY_SOME",
  DENY_ALL: "DENY_ALL",
} as const;
/**
 * @public
 */
export type AccessType = (typeof AccessType)[keyof typeof AccessType];

/**
 * @public
 * @enum
 */
export const AttachmentSource = {
  AWS: "AWS",
  PARTNER: "PARTNER",
} as const;
/**
 * @public
 */
export type AttachmentSource = (typeof AttachmentSource)[keyof typeof AttachmentSource];

/**
 * @public
 * @enum
 */
export const AwsEngagement = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type AwsEngagement = (typeof AwsEngagement)[keyof typeof AwsEngagement];

/**
 * @public
 * @enum
 */
export const BusinessPlanLocation = {
  AD: "AD",
  AE: "AE",
  AF: "AF",
  AG: "AG",
  AI: "AI",
  AL: "AL",
  AM: "AM",
  AO: "AO",
  AQ: "AQ",
  AR: "AR",
  AS: "AS",
  ASIA_PACIFIC_AND_JAPAN: "ASIA_PACIFIC_AND_JAPAN",
  AT: "AT",
  AU: "AU",
  AUSTRALIA_AND_NEW_ZEALAND: "AUSTRALIA_AND_NEW_ZEALAND",
  AW: "AW",
  AX: "AX",
  AZ: "AZ",
  BA: "BA",
  BB: "BB",
  BD: "BD",
  BE: "BE",
  BF: "BF",
  BG: "BG",
  BH: "BH",
  BI: "BI",
  BJ: "BJ",
  BL: "BL",
  BM: "BM",
  BN: "BN",
  BO: "BO",
  BQ: "BQ",
  BR: "BR",
  BRAZIL_SUB_REGION: "BRAZIL_SUB_REGION",
  BS: "BS",
  BT: "BT",
  BV: "BV",
  BW: "BW",
  BY: "BY",
  BZ: "BZ",
  CA: "CA",
  CANADA_SUB_REGION: "CANADA_SUB_REGION",
  CD: "CD",
  CF: "CF",
  CG: "CG",
  CH: "CH",
  CHINA_MAINLAND_AND_HONG_KONG: "CHINA_MAINLAND_AND_HONG_KONG",
  CI: "CI",
  CL: "CL",
  CM: "CM",
  CN: "CN",
  CO: "CO",
  CR: "CR",
  CU: "CU",
  CV: "CV",
  CW: "CW",
  CY: "CY",
  CZ: "CZ",
  DE: "DE",
  DJ: "DJ",
  DK: "DK",
  DM: "DM",
  DO: "DO",
  DZ: "DZ",
  EC: "EC",
  EE: "EE",
  EG: "EG",
  EH: "EH",
  ER: "ER",
  ES: "ES",
  ET: "ET",
  EUROPE_CENTRAL: "EUROPE_CENTRAL",
  EUROPE_MIDDLE_EAST_AND_AFRICA: "EUROPE_MIDDLE_EAST_AND_AFRICA",
  EUROPE_NORTH: "EUROPE_NORTH",
  EUROPE_SOUTH: "EUROPE_SOUTH",
  FI: "FI",
  FJ: "FJ",
  FK: "FK",
  FM: "FM",
  FO: "FO",
  FR: "FR",
  FRANCE_SUB_REGION: "FRANCE_SUB_REGION",
  GA: "GA",
  GB: "GB",
  GD: "GD",
  GE: "GE",
  GERMANY_SUB_REGION: "GERMANY_SUB_REGION",
  GF: "GF",
  GG: "GG",
  GH: "GH",
  GI: "GI",
  GL: "GL",
  GLOBAL: "GLOBAL",
  GM: "GM",
  GN: "GN",
  GP: "GP",
  GQ: "GQ",
  GR: "GR",
  GREATER_CHINA: "GREATER_CHINA",
  GS: "GS",
  GT: "GT",
  GU: "GU",
  GW: "GW",
  GY: "GY",
  HK: "HK",
  HN: "HN",
  HR: "HR",
  HT: "HT",
  HU: "HU",
  ID: "ID",
  IE: "IE",
  IL: "IL",
  IM: "IM",
  IN: "IN",
  INDIA_SUB_REGION: "INDIA_SUB_REGION",
  IO: "IO",
  IQ: "IQ",
  IR: "IR",
  IS: "IS",
  ISRAEL_SUB_REGION: "ISRAEL_SUB_REGION",
  IT: "IT",
  JAPAN_SUB_REGION: "JAPAN_SUB_REGION",
  JE: "JE",
  JM: "JM",
  JO: "JO",
  JP: "JP",
  KE: "KE",
  KG: "KG",
  KH: "KH",
  KI: "KI",
  KM: "KM",
  KN: "KN",
  KOREA_SUB_REGION: "KOREA_SUB_REGION",
  KR: "KR",
  KW: "KW",
  KY: "KY",
  KZ: "KZ",
  LA: "LA",
  LATIN_AMERICA: "LATIN_AMERICA",
  LB: "LB",
  LC: "LC",
  LI: "LI",
  LK: "LK",
  LR: "LR",
  LS: "LS",
  LT: "LT",
  LU: "LU",
  LV: "LV",
  LY: "LY",
  MA: "MA",
  MC: "MC",
  MD: "MD",
  ME: "ME",
  MEXICO_SUB_REGION: "MEXICO_SUB_REGION",
  MF: "MF",
  MG: "MG",
  MH: "MH",
  MIDDLE_EAST_NORTH_AFRICA_AND_TURKEY: "MIDDLE_EAST_NORTH_AFRICA_AND_TURKEY",
  MK: "MK",
  ML: "ML",
  MM: "MM",
  MN: "MN",
  MO: "MO",
  MP: "MP",
  MQ: "MQ",
  MR: "MR",
  MS: "MS",
  MT: "MT",
  MU: "MU",
  MV: "MV",
  MW: "MW",
  MX: "MX",
  MY: "MY",
  MZ: "MZ",
  NA: "NA",
  NC: "NC",
  NE: "NE",
  NF: "NF",
  NG: "NG",
  NI: "NI",
  NL: "NL",
  NO: "NO",
  NORTHERN_LATIN_AMERICA: "NORTHERN_LATIN_AMERICA",
  NORTH_AMERICA: "NORTH_AMERICA",
  NP: "NP",
  NR: "NR",
  NU: "NU",
  NZ: "NZ",
  OM: "OM",
  PA: "PA",
  PE: "PE",
  PF: "PF",
  PG: "PG",
  PH: "PH",
  PK: "PK",
  PL: "PL",
  PM: "PM",
  PN: "PN",
  PR: "PR",
  PS: "PS",
  PT: "PT",
  PW: "PW",
  PY: "PY",
  QA: "QA",
  RE: "RE",
  RO: "RO",
  RS: "RS",
  RU: "RU",
  RW: "RW",
  SA: "SA",
  SB: "SB",
  SC: "SC",
  SD: "SD",
  SE: "SE",
  SG: "SG",
  SH: "SH",
  SI: "SI",
  SK: "SK",
  SL: "SL",
  SM: "SM",
  SN: "SN",
  SO: "SO",
  SOUTHEAST_ASIA: "SOUTHEAST_ASIA",
  SOUTHERN_LATIN_AMERICA: "SOUTHERN_LATIN_AMERICA",
  SR: "SR",
  SS: "SS",
  ST: "ST",
  SUB_SAHARAN_AFRICA: "SUB_SAHARAN_AFRICA",
  SV: "SV",
  SX: "SX",
  SY: "SY",
  SZ: "SZ",
  TAIWAN_SUB_REGION: "TAIWAN_SUB_REGION",
  TC: "TC",
  TD: "TD",
  TF: "TF",
  TG: "TG",
  TH: "TH",
  TJ: "TJ",
  TK: "TK",
  TL: "TL",
  TM: "TM",
  TN: "TN",
  TO: "TO",
  TR: "TR",
  TT: "TT",
  TV: "TV",
  TW: "TW",
  TZ: "TZ",
  UA: "UA",
  UG: "UG",
  UM: "UM",
  UNITED_KINGDOM_AND_IRELAND: "UNITED_KINGDOM_AND_IRELAND",
  UNITED_STATES_SUB_REGION: "UNITED_STATES_SUB_REGION",
  US: "US",
  UY: "UY",
  UZ: "UZ",
  VA: "VA",
  VC: "VC",
  VE: "VE",
  VG: "VG",
  VI: "VI",
  VN: "VN",
  VU: "VU",
  WF: "WF",
  XK: "XK",
  YE: "YE",
  YT: "YT",
  ZA: "ZA",
  ZM: "ZM",
  ZW: "ZW",
} as const;
/**
 * @public
 */
export type BusinessPlanLocation = (typeof BusinessPlanLocation)[keyof typeof BusinessPlanLocation];

/**
 * @public
 * @enum
 */
export const BusinessPlanStatus = {
  ACTIVE: "ACTIVE",
  CANCELED: "CANCELED",
  COMPLETED: "COMPLETED",
  DRAFT: "DRAFT",
  IN_REVIEW: "IN_REVIEW",
} as const;
/**
 * @public
 */
export type BusinessPlanStatus = (typeof BusinessPlanStatus)[keyof typeof BusinessPlanStatus];

/**
 * @public
 * @enum
 */
export const BusinessPlanSubmissionTaskStatus = {
  CANCELED: "CANCELED",
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type BusinessPlanSubmissionTaskStatus =
  (typeof BusinessPlanSubmissionTaskStatus)[keyof typeof BusinessPlanSubmissionTaskStatus];

/**
 * @public
 * @enum
 */
export const BusinessPlanItemStage = {
  BUILD: "BUILD",
  MARKET: "MARKET",
  ONBOARD: "ONBOARD",
  SELL: "SELL",
} as const;
/**
 * @public
 */
export type BusinessPlanItemStage = (typeof BusinessPlanItemStage)[keyof typeof BusinessPlanItemStage];

/**
 * @public
 * @enum
 */
export const BusinessPlanItemStatus = {
  AT_RISK: "AT_RISK",
  COMPLETED: "COMPLETED",
  DROPPED: "DROPPED",
  MISSED: "MISSED",
  NOT_COMPLETE: "NOT_COMPLETE",
  NOT_STARTED: "NOT_STARTED",
  ON_TRACK: "ON_TRACK",
} as const;
/**
 * @public
 */
export type BusinessPlanItemStatus = (typeof BusinessPlanItemStatus)[keyof typeof BusinessPlanItemStatus];

/**
 * @public
 * @enum
 */
export const BusinessPlanItemType = {
  ACTIVITY: "ACTIVITY",
  GOAL: "GOAL",
  INITIATIVE: "INITIATIVE",
  KPI: "KPI",
  PARTNERSHIP_GOAL: "PARTNERSHIP_GOAL",
  STRATEGIC_GOAL: "STRATEGIC_GOAL",
} as const;
/**
 * @public
 */
export type BusinessPlanItemType = (typeof BusinessPlanItemType)[keyof typeof BusinessPlanItemType];

/**
 * @public
 * @enum
 */
export const CompletionStatus = {
  COMPLETED: "COMPLETED",
  DID_NOT_MEET: "DID_NOT_MEET",
} as const;
/**
 * @public
 */
export type CompletionStatus = (typeof CompletionStatus)[keyof typeof CompletionStatus];

/**
 * @public
 * @enum
 */
export const BusinessPlanAttachmentImportTaskStatus = {
  CANCELED: "CANCELED",
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type BusinessPlanAttachmentImportTaskStatus =
  (typeof BusinessPlanAttachmentImportTaskStatus)[keyof typeof BusinessPlanAttachmentImportTaskStatus];

/**
 * @public
 * @enum
 */
export const BusinessPlanHistoryScope = {
  ITEM: "ITEM",
  PLAN: "PLAN",
} as const;
/**
 * @public
 */
export type BusinessPlanHistoryScope = (typeof BusinessPlanHistoryScope)[keyof typeof BusinessPlanHistoryScope];

/**
 * @public
 * @enum
 */
export const BusinessPlanHistoryAction = {
  CREATE: "CREATE",
  DELETE: "DELETE",
  UPDATE: "UPDATE",
} as const;
/**
 * @public
 */
export type BusinessPlanHistoryAction = (typeof BusinessPlanHistoryAction)[keyof typeof BusinessPlanHistoryAction];

/**
 * @public
 * @enum
 */
export const BusinessPlanHistoryChangeActor = {
  AWS: "AWS",
  PARTNER: "PARTNER",
} as const;
/**
 * @public
 */
export type BusinessPlanHistoryChangeActor =
  (typeof BusinessPlanHistoryChangeActor)[keyof typeof BusinessPlanHistoryChangeActor];

/**
 * @public
 * @enum
 */
export const ParticipantType = {
  RECEIVER: "RECEIVER",
  SENDER: "SENDER",
} as const;
/**
 * @public
 */
export type ParticipantType = (typeof ParticipantType)[keyof typeof ParticipantType];

/**
 * @public
 * @enum
 */
export const InvitationStatus = {
  ACCEPTED: "ACCEPTED",
  CANCELED: "CANCELED",
  EXPIRED: "EXPIRED",
  PENDING: "PENDING",
  REJECTED: "REJECTED",
} as const;
/**
 * @public
 */
export type InvitationStatus = (typeof InvitationStatus)[keyof typeof InvitationStatus];

/**
 * @public
 * @enum
 */
export const ProfileValidationErrorReason = {
  DUPLICATE_PROFILE: "DUPLICATE_PROFILE",
  INVALID_CONTENT: "INVALID_CONTENT",
  INVALID_LOGO: "INVALID_LOGO",
  INVALID_LOGO_FILE: "INVALID_LOGO_FILE",
  INVALID_LOGO_SIZE: "INVALID_LOGO_SIZE",
  INVALID_LOGO_URL: "INVALID_LOGO_URL",
  INVALID_WEBSITE_URL: "INVALID_WEBSITE_URL",
} as const;
/**
 * @public
 */
export type ProfileValidationErrorReason =
  (typeof ProfileValidationErrorReason)[keyof typeof ProfileValidationErrorReason];

/**
 * @public
 * @enum
 */
export const ProfileTaskStatus = {
  CANCELED: "CANCELED",
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type ProfileTaskStatus = (typeof ProfileTaskStatus)[keyof typeof ProfileTaskStatus];

/**
 * @public
 * @enum
 */
export const IndustrySegment = {
  AGRICULTURE_MINING: "AGRICULTURE_MINING",
  BIOTECHNOLOGY: "BIOTECHNOLOGY",
  BUSINESS_CONSUMER_SERVICES: "BUSINESS_CONSUMER_SERVICES",
  BUSINESS_SERV: "BUSINESS_SERV",
  COMMUNICATIONS: "COMMUNICATIONS",
  COMPUTERS_ELECTRONICS: "COMPUTERS_ELECTRONICS",
  COMPUTER_HARDWARE: "COMPUTER_HARDWARE",
  COMPUTER_SOFTWARE: "COMPUTER_SOFTWARE",
  CONSUMER_GOODS: "CONSUMER_GOODS",
  CONSUMER_RELATED: "CONSUMER_RELATED",
  EDUCATION: "EDUCATION",
  ENERGY_UTILITIES: "ENERGY_UTILITIES",
  FINANCIAL_SERVICES: "FINANCIAL_SERVICES",
  GAMING: "GAMING",
  GOVERNMENT: "GOVERNMENT",
  GOVERNMENT_EDUCATION_PUBLIC_SERVICES: "GOVERNMENT_EDUCATION_PUBLIC_SERVICES",
  HEALTHCARE: "HEALTHCARE",
  HEALTHCARE_PHARMACEUTICALS_BIOTECH: "HEALTHCARE_PHARMACEUTICALS_BIOTECH",
  INDUSTRIAL_ENERGY: "INDUSTRIAL_ENERGY",
  INTERNET_SPECIFIC: "INTERNET_SPECIFIC",
  LIFE_SCIENCES: "LIFE_SCIENCES",
  MANUFACTURING: "MANUFACTURING",
  MEDIA_ENTERTAINMENT: "MEDIA_ENTERTAINMENT",
  MEDIA_ENTERTAINMENT_LEISURE: "MEDIA_ENTERTAINMENT_LEISURE",
  MEDICAL_HEALTH: "MEDICAL_HEALTH",
  NON_PROFIT_ORGANIZATION: "NON_PROFIT_ORGANIZATION",
  OTHER: "OTHER",
  PROFESSIONAL_SERVICES: "PROFESSIONAL_SERVICES",
  REAL_ESTATE_CONSTRUCTION: "REAL_ESTATE_CONSTRUCTION",
  RETAIL: "RETAIL",
  RETAIL_WHOLESALE_DISTRIBUTION: "RETAIL_WHOLESALE_DISTRIBUTION",
  SEMICONDUCTOR_ELECTR: "SEMICONDUCTOR_ELECTR",
  SOFTWARE_INTERNET: "SOFTWARE_INTERNET",
  TELECOMMUNICATIONS: "TELECOMMUNICATIONS",
  TRANSPORTATION_LOGISTICS: "TRANSPORTATION_LOGISTICS",
  TRAVEL_HOSPITALITY: "TRAVEL_HOSPITALITY",
  WHOLESALE_DISTRIBUTION: "WHOLESALE_DISTRIBUTION",
} as const;
/**
 * @public
 */
export type IndustrySegment = (typeof IndustrySegment)[keyof typeof IndustrySegment];

/**
 * @public
 * @enum
 */
export const PrimarySolutionType = {
  COMMUNICATION_SERVICES: "COMMUNICATION_SERVICES",
  CONSULTING_SERVICES: "CONSULTING_SERVICES",
  HARDWARE_PRODUCTS: "HARDWARE_PRODUCTS",
  MANAGED_SERVICES: "MANAGED_SERVICES",
  PROFESSIONAL_SERVICES: "PROFESSIONAL_SERVICES",
  SOFTWARE_PRODUCTS: "SOFTWARE_PRODUCTS",
  TRAINING_SERVICES: "TRAINING_SERVICES",
  VALUE_ADDED_RESALE_AWS_SERVICES: "VALUE_ADDED_RESALE_AWS_SERVICES",
} as const;
/**
 * @public
 */
export type PrimarySolutionType = (typeof PrimarySolutionType)[keyof typeof PrimarySolutionType];

/**
 * @public
 * @enum
 */
export const ProfileVisibility = {
  PRIVATE: "PRIVATE",
  PUBLIC: "PUBLIC",
} as const;
/**
 * @public
 */
export type ProfileVisibility = (typeof ProfileVisibility)[keyof typeof ProfileVisibility];

/**
 * @public
 * @enum
 */
export const QualificationsAssociationStatus = {
  ASSOCIATED: "ASSOCIATED",
  NOT_ASSOCIATED: "NOT_ASSOCIATED",
} as const;
/**
 * @public
 */
export type QualificationsAssociationStatus =
  (typeof QualificationsAssociationStatus)[keyof typeof QualificationsAssociationStatus];

/**
 * @public
 * @enum
 */
export const QualificationsAssociationTaskStatus = {
  IN_PROGRESS: "IN_PROGRESS",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type QualificationsAssociationTaskStatus =
  (typeof QualificationsAssociationTaskStatus)[keyof typeof QualificationsAssociationTaskStatus];

/**
 * @public
 * @enum
 */
export const QualificationsDisassociationTaskStatus = {
  IN_PROGRESS: "IN_PROGRESS",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type QualificationsDisassociationTaskStatus =
  (typeof QualificationsDisassociationTaskStatus)[keyof typeof QualificationsDisassociationTaskStatus];

/**
 * @public
 * @enum
 */
export const VerificationType = {
  BUSINESS_VERIFICATION: "BUSINESS_VERIFICATION",
  REGISTRANT_VERIFICATION: "REGISTRANT_VERIFICATION",
} as const;
/**
 * @public
 */
export type VerificationType = (typeof VerificationType)[keyof typeof VerificationType];

/**
 * @public
 * @enum
 */
export const VerificationStatus = {
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  PENDING_CUSTOMER_ACTION: "PENDING_CUSTOMER_ACTION",
  REJECTED: "REJECTED",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type VerificationStatus = (typeof VerificationStatus)[keyof typeof VerificationStatus];
