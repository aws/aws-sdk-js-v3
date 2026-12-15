// smithy-typescript generated code
import type {
  CertificateField,
  NotificationChannel,
  NotificationEvent,
  TipStatus,
  TipSubjectSource,
  TipSubjectType,
  TrustAnchorType,
} from "./enums";

/**
 * A single mapping entry for each supported specifier or sub-field.
 *
 * @public
 */
export interface MappingRule {
  /**
   * Specifier within a certificate field, such as CN, OU, or UID from the Subject field.
   *
   * @public
   */
  specifier: string | undefined;
}

/**
 * A mapping applied to the authenticating end-entity certificate.
 *
 * @public
 */
export interface AttributeMapping {
  /**
   * Fields (x509Subject, x509Issuer and x509SAN) within X.509 certificates.
   *
   * @public
   */
  certificateField?: CertificateField | undefined;

  /**
   * A list of mapping entries for every supported specifier or sub-field.
   *
   * @public
   */
  mappingRules?: MappingRule[] | undefined;
}

/**
 * A label that consists of a key and value you define.
 *
 * @public
 */
export interface Tag {
  /**
   * The tag key.
   *
   * @public
   */
  key: string | undefined;

  /**
   * The tag value.
   *
   * @public
   */
  value: string | undefined;
}

/**
 * The trusted identity propagation (TIP) settings of a profile. When you enable TIP, sessions from the profile include the identity from
 * the certificate in `aws:OriginIdentity` condition keys, which callers can't set.
 *
 * @public
 */
export interface TipConfiguration {
  /**
   * Specifies whether you use trusted identity propagation (TIP) for the profile. This field supports the following values:
   *
   * - `ENABLED` – Sessions from the profile include the `aws:OriginIdentity` condition keys.
   * - `DISABLED` – Sessions from the profile don't include these keys.
   *
   * @public
   */
  status: TipStatus | undefined;

  /**
   * Specifies whether the certificates for the profile identify workloads or people. This field supports the following values:
   *
   * - `workload` – The certificates identify workloads.
   * - `user` – The certificates identify people.
   *
   * Sessions include the value in `aws:OriginIdentity/SubjectType`. If you omit this field, sessions don't include that key.
   *
   * @public
   */
  subjectType?: TipSubjectType | undefined;

  /**
   * The certificate field whose value becomes the subject, `aws:OriginIdentity/Subject`. This field supports the following values:
   *
   * - `x509Subject/CN` (default) – The common name (CN) in the certificate's Subject.
   * - `x509SAN/URI` – The first URI in the certificate's Subject Alternative Name (SAN) extension.
   *
   * The profile's attribute mappings must include a rule for this field, and the default attribute mappings include one for each value. If
   * the certificate has no value for the field, `CreateSession` denies the request.
   *
   * @public
   */
  subjectSource?: TipSubjectSource | undefined;
}

/**
 * @public
 */
export interface CreateProfileRequest {
  /**
   * The name of the profile.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Unused, saved for future use. Will likely specify whether instance properties are required in temporary credential requests with this
   * profile.
   *
   * @public
   */
  requireInstanceProperties?: boolean | undefined;

  /**
   * A session policy that applies to the trust boundary of the vended session credentials.
   *
   * @public
   */
  sessionPolicy?: string | undefined;

  /**
   * A list of IAM roles that this profile can assume in a temporary credential request.
   *
   * @public
   */
  roleArns: string[] | undefined;

  /**
   * A list of managed policy ARNs that apply to the vended session credentials.
   *
   * @public
   */
  managedPolicyArns?: string[] | undefined;

  /**
   * Used to determine how long sessions vended using this profile are valid for. See the `Expiration` section of the [CreateSession API
   * documentation](https://docs.aws.amazon.com/rolesanywhere/latest/userguide/authentication-create-session.html#credentials-object) page
   * for more details. In requests, if this value is not provided, the default value will be 3600.
   *
   * @public
   */
  durationSeconds?: number | undefined;

  /**
   * Specifies whether the profile is enabled.
   *
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * The tags to attach to the profile.
   *
   * @public
   */
  tags?: Tag[] | undefined;

  /**
   * Used to determine if a custom role session name will be accepted in a temporary credential request.
   *
   * @public
   */
  acceptRoleSessionName?: boolean | undefined;

  /**
   * An alias for the profile. When you set an alias, the response includes the alias ARN of the profile in `aliasArn`.
   *
   * An alias name contains 1 to 256 characters. It must begin with a letter (A-Z or a-z). It can contain only letters (A-Z and a-z),
   * numbers (0-9), underscores (_), hyphens (-), and forward slashes (/). A forward slash can appear only between two other characters, so
   * an alias name can't end with a forward slash or contain two in a row. Alias names that begin with `aws/`, in any combination of
   * uppercase and lowercase letters, are reserved. Alias names are case sensitive.
   *
   * The alias name must be unique among resources of the same type in your account and Region. If another resource of the same type already
   * has the alias, the request fails with a `ValidationException`. An invalid or reserved alias name also causes a `ValidationException`.
   *
   * If you omit this parameter or specify an empty string, the resource is created without an alias.
   *
   * @public
   */
  aliasName?: string | undefined;

  /**
   * The trusted identity propagation (TIP) settings for the profile. When you enable TIP, sessions from the profile include the identity
   * from the certificate in `aws:OriginIdentity` condition keys.
   *
   * If you omit this parameter, the profile doesn't use TIP.
   *
   * @public
   */
  tipConfiguration?: TipConfiguration | undefined;
}

/**
 * The state of the profile after a read or write operation.
 *
 * @public
 */
export interface ProfileDetail {
  /**
   * The unique identifier of the profile.
   *
   * @public
   */
  profileId?: string | undefined;

  /**
   * The ARN of the profile.
   *
   * @public
   */
  profileArn?: string | undefined;

  /**
   * The name of the profile.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Unused, saved for future use. Will likely specify whether instance properties are required in temporary credential requests with this
   * profile.
   *
   * @public
   */
  requireInstanceProperties?: boolean | undefined;

  /**
   * Indicates whether the profile is enabled.
   *
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * The Amazon Web Services account that created the profile.
   *
   * @public
   */
  createdBy?: string | undefined;

  /**
   * A session policy that applies to the trust boundary of the vended session credentials.
   *
   * @public
   */
  sessionPolicy?: string | undefined;

  /**
   * A list of IAM roles that this profile can assume in a temporary credential request.
   *
   * @public
   */
  roleArns?: string[] | undefined;

  /**
   * A list of managed policy ARNs that apply to the vended session credentials.
   *
   * @public
   */
  managedPolicyArns?: string[] | undefined;

  /**
   * The ISO-8601 timestamp when the profile was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The ISO-8601 timestamp when the profile was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Used to determine how long sessions vended using this profile are valid for. See the `Expiration` section of the [CreateSession API
   * documentation](https://docs.aws.amazon.com/rolesanywhere/latest/userguide/authentication-create-session.html#credentials-object) page
   * for more details. In requests, if this value is not provided, the default value will be 3600.
   *
   * @public
   */
  durationSeconds?: number | undefined;

  /**
   * Used to determine if a custom role session name will be accepted in a temporary credential request.
   *
   * @public
   */
  acceptRoleSessionName?: boolean | undefined;

  /**
   * A mapping applied to the authenticating end-entity certificate.
   *
   * @public
   */
  attributeMappings?: AttributeMapping[] | undefined;

  /**
   * The alias of the profile. Present only if the profile has an alias.
   *
   * @public
   */
  aliasName?: string | undefined;

  /**
   * The alias ARN of the profile, in the form `arn:partition:rolesanywhere:region:account:alias/profile/alias-name`. Present only if the
   * profile has an alias.
   *
   * You can use the alias ARN in place of the resource ID or ARN in the request parameters whose descriptions say that they accept an alias
   * ARN. Don't use the alias ARN in Identity and Access Management (IAM) policies. A policy statement that names an alias ARN doesn't apply
   * to the resource that holds the alias. Write policies with the ARN that contains the resource ID instead.
   *
   * @public
   */
  aliasArn?: string | undefined;

  /**
   * The trusted identity propagation (TIP) settings of the profile.
   *
   * @public
   */
  tipConfiguration?: TipConfiguration | undefined;

  /**
   * The alias that the resource had before the update request. IAM Roles Anywhere returns this value only in the response to an update
   * request that changed or removed an existing alias. It isn't returned when the alias was unchanged, when the resource had no alias
   * before the request, or by other operations.
   *
   * @public
   */
  previousAliasName?: string | undefined;
}

/**
 * @public
 */
export interface ProfileDetailResponse {
  /**
   * The state of the profile after a read or write operation.
   *
   * @public
   */
  profile?: ProfileDetail | undefined;
}

/**
 * Customizable notification settings that will be applied to notification events. IAM Roles Anywhere consumes these settings while
 * notifying across multiple channels - CloudWatch metrics, EventBridge, and Health Dashboard.
 *
 * @public
 */
export interface NotificationSetting {
  /**
   * Indicates whether the notification setting is enabled.
   *
   * @public
   */
  enabled: boolean | undefined;

  /**
   * The event to which this notification setting is applied.
   *
   * @public
   */
  event: NotificationEvent | undefined;

  /**
   * The number of days before a notification event. This value is required for a notification setting that is enabled.
   *
   * @public
   */
  threshold?: number | undefined;

  /**
   * The specified channel of notification. IAM Roles Anywhere uses CloudWatch metrics, EventBridge, and Health Dashboard to notify for an
   * event.
   *
   * > **Note:** In the absence of a specific channel, IAM Roles Anywhere applies this setting to 'ALL' channels.
   *
   * @public
   */
  channel?: NotificationChannel | undefined;
}

/**
 * The data field of the trust anchor depending on its type.
 *
 * @public
 */
export type SourceData =
  | SourceData.AcmPcaArnMember
  | SourceData.X509CertificateDataMember
  | SourceData.$UnknownMember;

/**
 * @public
 */
export namespace SourceData {
  /**
   * The PEM-encoded data for the certificate anchor. Included for trust anchors of type `CERTIFICATE_BUNDLE`.
   *
   * @public
   */
  export interface X509CertificateDataMember {
    x509CertificateData: string;
    acmPcaArn?: never;
    $unknown?: never;
  }

  /**
   * The root certificate of the Private Certificate Authority specified by this ARN is used in trust validation for temporary credential
   * requests. Included for trust anchors of type `AWS_ACM_PCA`.
   *
   * @public
   */
  export interface AcmPcaArnMember {
    x509CertificateData?: never;
    acmPcaArn: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    x509CertificateData?: never;
    acmPcaArn?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    x509CertificateData: (value: string) => T;
    acmPcaArn: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The trust anchor type and its related certificate data.
 *
 * @public
 */
export interface Source {
  /**
   * The type of the trust anchor.
   *
   * @public
   */
  sourceType?: TrustAnchorType | undefined;

  /**
   * The data field of the trust anchor depending on its type.
   *
   * @public
   */
  sourceData?: SourceData | undefined;
}

/**
 * @public
 */
export interface CreateTrustAnchorRequest {
  /**
   * The name of the trust anchor.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The trust anchor type and its related certificate data.
   *
   * @public
   */
  source: Source | undefined;

  /**
   * Specifies whether the trust anchor is enabled.
   *
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * Specifies whether the trust anchor checks certificate revocation status against CRL distribution points.
   *
   * @public
   */
  crlDpRevocationEnabled?: boolean | undefined;

  /**
   * The tags to attach to the trust anchor.
   *
   * @public
   */
  tags?: Tag[] | undefined;

  /**
   * A list of notification settings to be associated to the trust anchor.
   *
   * @public
   */
  notificationSettings?: NotificationSetting[] | undefined;

  /**
   * An alias for the trust anchor. When you set an alias, the response includes the alias ARN of the trust anchor in `aliasArn`.
   *
   * An alias name contains 1 to 256 characters. It must begin with a letter (A-Z or a-z). It can contain only letters (A-Z and a-z),
   * numbers (0-9), underscores (_), hyphens (-), and forward slashes (/). A forward slash can appear only between two other characters, so
   * an alias name can't end with a forward slash or contain two in a row. Alias names that begin with `aws/`, in any combination of
   * uppercase and lowercase letters, are reserved. Alias names are case sensitive.
   *
   * The alias name must be unique among resources of the same type in your account and Region. If another resource of the same type already
   * has the alias, the request fails with a `ValidationException`. An invalid or reserved alias name also causes a `ValidationException`.
   *
   * If you omit this parameter or specify an empty string, the resource is created without an alias.
   *
   * @public
   */
  aliasName?: string | undefined;
}

/**
 * The state of a notification setting.
 *
 * A notification setting includes information such as event name, threshold, status of the notification setting, and the channel to
 * notify.
 *
 * @public
 */
export interface NotificationSettingDetail {
  /**
   * Indicates whether the notification setting is enabled.
   *
   * @public
   */
  enabled: boolean | undefined;

  /**
   * The event to which this notification setting is applied.
   *
   * @public
   */
  event: NotificationEvent | undefined;

  /**
   * The number of days before a notification event.
   *
   * @public
   */
  threshold?: number | undefined;

  /**
   * The specified channel of notification. IAM Roles Anywhere uses CloudWatch metrics, EventBridge, and Health Dashboard to notify for an
   * event.
   *
   * > **Note:** In the absence of a specific channel, IAM Roles Anywhere applies this setting to 'ALL' channels.
   *
   * @public
   */
  channel?: NotificationChannel | undefined;

  /**
   * The principal that configured the notification setting. For default settings configured by IAM Roles Anywhere, the value is
   * `rolesanywhere.amazonaws.com`, and for customized notifications settings, it is the respective account ID.
   *
   * @public
   */
  configuredBy?: string | undefined;
}

/**
 * The state of the trust anchor after a read or write operation.
 *
 * @public
 */
export interface TrustAnchorDetail {
  /**
   * The unique identifier of the trust anchor.
   *
   * @public
   */
  trustAnchorId?: string | undefined;

  /**
   * The ARN of the trust anchor.
   *
   * @public
   */
  trustAnchorArn?: string | undefined;

  /**
   * The name of the trust anchor.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The trust anchor type and its related certificate data.
   *
   * @public
   */
  source?: Source | undefined;

  /**
   * Indicates whether the trust anchor is enabled.
   *
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * Specifies whether the trust anchor checks certificate revocation status against CRL distribution points.
   *
   * @public
   */
  crlDpRevocationEnabled?: boolean | undefined;

  /**
   * The ISO-8601 timestamp when the trust anchor was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The ISO-8601 timestamp when the trust anchor was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * A list of notification settings to be associated to the trust anchor.
   *
   * @public
   */
  notificationSettings?: NotificationSettingDetail[] | undefined;

  /**
   * The alias of the trust anchor. Present only if the trust anchor has an alias.
   *
   * @public
   */
  aliasName?: string | undefined;

  /**
   * The alias ARN of the trust anchor, in the form `arn:partition:rolesanywhere:region:account:alias/trust-anchor/alias-name`. Present only
   * if the trust anchor has an alias.
   *
   * You can use the alias ARN in place of the resource ID or ARN in the request parameters whose descriptions say that they accept an alias
   * ARN. Don't use the alias ARN in Identity and Access Management (IAM) policies. A policy statement that names an alias ARN doesn't apply
   * to the resource that holds the alias. Write policies with the ARN that contains the resource ID instead.
   *
   * @public
   */
  aliasArn?: string | undefined;

  /**
   * The alias that the resource had before the update request. IAM Roles Anywhere returns this value only in the response to an update
   * request that changed or removed an existing alias. It isn't returned when the alias was unchanged, when the resource had no alias
   * before the request, or by other operations.
   *
   * @public
   */
  previousAliasName?: string | undefined;
}

/**
 * @public
 */
export interface TrustAnchorDetailResponse {
  /**
   * The state of the trust anchor after a read or write operation.
   *
   * @public
   */
  trustAnchor: TrustAnchorDetail | undefined;
}

/**
 * A record of a presented X509 credential from a temporary credential request.
 *
 * @public
 */
export interface CredentialSummary {
  /**
   * The ISO-8601 time stamp of when the certificate was last used in a temporary credential request.
   *
   * @public
   */
  seenAt?: Date | undefined;

  /**
   * The serial number of the certificate.
   *
   * @public
   */
  serialNumber?: string | undefined;

  /**
   * The fully qualified domain name of the issuing certificate for the presented end-entity certificate.
   *
   * @public
   */
  issuer?: string | undefined;

  /**
   * Indicates whether the credential is enabled.
   *
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * The PEM-encoded data of the certificate.
   *
   * @public
   */
  x509CertificateData?: string | undefined;

  /**
   * Indicates whether the temporary credential request was successful.
   *
   * @public
   */
  failed?: boolean | undefined;
}

/**
 * The state of the certificate revocation list (CRL) after a read or write operation.
 *
 * @public
 */
export interface CrlDetail {
  /**
   * The unique identifier of the certificate revocation list (CRL).
   *
   * @public
   */
  crlId?: string | undefined;

  /**
   * The ARN of the certificate revocation list (CRL).
   *
   * @public
   */
  crlArn?: string | undefined;

  /**
   * The name of the certificate revocation list (CRL).
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Indicates whether the certificate revocation list (CRL) is enabled.
   *
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * The state of the certificate revocation list (CRL) after a read or write operation.
   *
   * @public
   */
  crlData?: Uint8Array | undefined;

  /**
   * The ARN of the TrustAnchor the certificate revocation list (CRL) will provide revocation for.
   *
   * @public
   */
  trustAnchorArn?: string | undefined;

  /**
   * The ISO-8601 timestamp when the certificate revocation list (CRL) was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The ISO-8601 timestamp when the certificate revocation list (CRL) was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * The alias of the certificate revocation list (CRL). Present only if the CRL has an alias.
   *
   * @public
   */
  aliasName?: string | undefined;

  /**
   * The alias ARN of the certificate revocation list (CRL), in the form `arn:partition:rolesanywhere:region:account:alias/crl/alias-name`.
   * Present only if the CRL has an alias.
   *
   * You can use the alias ARN in place of the resource ID or ARN in the request parameters whose descriptions say that they accept an alias
   * ARN. Don't use the alias ARN in Identity and Access Management (IAM) policies. A policy statement that names an alias ARN doesn't apply
   * to the resource that holds the alias. Write policies with the ARN that contains the resource ID instead.
   *
   * @public
   */
  aliasArn?: string | undefined;

  /**
   * The alias that the resource had before the update request. IAM Roles Anywhere returns this value only in the response to an update
   * request that changed or removed an existing alias. It isn't returned when the alias was unchanged, when the resource had no alias
   * before the request, or by other operations.
   *
   * @public
   */
  previousAliasName?: string | undefined;
}

/**
 * @public
 */
export interface CrlDetailResponse {
  /**
   * The state of the certificate revocation list (CRL) after a read or write operation.
   *
   * @public
   */
  crl: CrlDetail | undefined;
}

/**
 * @public
 */
export interface ScalarCrlRequest {
  /**
   * The certificate revocation list (CRL) to act on. You can specify one of the following:
   *
   * - The CRL ID.
   * - The CRL ARN.
   * - The alias ARN of the CRL.
   *
   * An ARN must be for a CRL in your account and Region.
   *
   * @public
   */
  crlId: string | undefined;
}

/**
 * @public
 */
export interface ImportCrlRequest {
  /**
   * The name of the certificate revocation list (CRL).
   *
   * @public
   */
  name: string | undefined;

  /**
   * The x509 v3 specified certificate revocation list (CRL).
   *
   * @public
   */
  crlData: Uint8Array | undefined;

  /**
   * Specifies whether the certificate revocation list (CRL) is enabled.
   *
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * A list of tags to attach to the certificate revocation list (CRL).
   *
   * @public
   */
  tags?: Tag[] | undefined;

  /**
   * The ARN of the trust anchor that the certificate revocation list (CRL) provides revocation for. Specify the trust anchor ARN that
   * contains the trust anchor ID. This parameter doesn't support alias ARNs. If you specify an alias ARN, the request fails with
   * `ResourceNotFoundException`.
   *
   * @public
   */
  trustAnchorArn: string | undefined;

  /**
   * An alias for the certificate revocation list (CRL). When you set an alias, the response includes the alias ARN of the CRL in
   * `aliasArn`.
   *
   * An alias name contains 1 to 256 characters. It must begin with a letter (A-Z or a-z). It can contain only letters (A-Z and a-z),
   * numbers (0-9), underscores (_), hyphens (-), and forward slashes (/). A forward slash can appear only between two other characters, so
   * an alias name can't end with a forward slash or contain two in a row. Alias names that begin with `aws/`, in any combination of
   * uppercase and lowercase letters, are reserved. Alias names are case sensitive.
   *
   * The alias name must be unique among resources of the same type in your account and Region. If another resource of the same type already
   * has the alias, the request fails with a `ValidationException`. An invalid or reserved alias name also causes a `ValidationException`.
   *
   * If you omit this parameter or specify an empty string, the resource is created without an alias.
   *
   * @public
   */
  aliasName?: string | undefined;
}

/**
 * @public
 */
export interface ListCrlsResponse {
  /**
   * A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results,
   * make the request again with this value.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * A list of certificate revocation lists (CRL).
   *
   * @public
   */
  crls?: CrlDetail[] | undefined;
}

/**
 * @public
 */
export interface ListRequest {
  /**
   * A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results,
   * make the request again with this value.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The number of resources in the paginated list.
   *
   * @public
   */
  pageSize?: number | undefined;
}

/**
 * @public
 */
export interface UpdateCrlRequest {
  /**
   * The certificate revocation list (CRL) to act on. You can specify one of the following:
   *
   * - The CRL ID.
   * - The CRL ARN.
   * - The alias ARN of the CRL.
   *
   * An ARN must be for a CRL in your account and Region.
   *
   * @public
   */
  crlId: string | undefined;

  /**
   * The name of the Crl.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The x509 v3 specified certificate revocation list (CRL).
   *
   * @public
   */
  crlData?: Uint8Array | undefined;

  /**
   * The alias for the certificate revocation list (CRL).
   *
   * You can use this parameter in the following ways:
   *
   * - To set or change the alias, specify the new alias name. After the change, the previous alias ARN no longer identifies the resource.
   *   You can then assign the previous alias to another resource of the same type. A change can take a short time to take effect for
   *   requests that use an alias ARN.
   * - To remove the alias, specify an empty string.
   * - To keep the current alias, omit this parameter.
   *
   * An alias name contains 1 to 256 characters. It must begin with a letter (A-Z or a-z). It can contain only letters (A-Z and a-z),
   * numbers (0-9), underscores (_), hyphens (-), and forward slashes (/). A forward slash can appear only between two other characters, so
   * an alias name can't end with a forward slash or contain two in a row. Alias names that begin with `aws/`, in any combination of
   * uppercase and lowercase letters, are reserved. Alias names are case sensitive.
   *
   * The alias name must be unique among resources of the same type in your account and Region. If another resource of the same type already
   * has the alias, the request fails with a `ValidationException`. An invalid or reserved alias name also causes a `ValidationException`.
   *
   * @public
   */
  aliasName?: string | undefined;
}

/**
 * @public
 */
export interface DeleteAttributeMappingRequest {
  /**
   * The profile to act on. You can specify one of the following:
   *
   * - The profile ID.
   * - The profile ARN.
   * - The alias ARN of the profile.
   *
   * An ARN must be for a profile in your account and Region.
   *
   * @public
   */
  profileId: string | undefined;

  /**
   * Fields (x509Subject, x509Issuer and x509SAN) within X.509 certificates.
   *
   * @public
   */
  certificateField: CertificateField | undefined;

  /**
   * A list of specifiers of a certificate field; for example, CN, OU, UID from a Subject.
   *
   * @public
   */
  specifiers?: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteAttributeMappingResponse {
  /**
   * The state of the profile after a read or write operation.
   *
   * @public
   */
  profile: ProfileDetail | undefined;
}

/**
 * @public
 */
export interface ScalarProfileRequest {
  /**
   * The profile to act on. You can specify one of the following:
   *
   * - The profile ID.
   * - The profile ARN.
   * - The alias ARN of the profile.
   *
   * An ARN must be for a profile in your account and Region.
   *
   * @public
   */
  profileId: string | undefined;
}

/**
 * @public
 */
export interface ScalarTrustAnchorRequest {
  /**
   * The trust anchor to act on. You can specify one of the following:
   *
   * - The trust anchor ID.
   * - The trust anchor ARN.
   * - The alias ARN of the trust anchor.
   *
   * An ARN must be for a trust anchor in your account and Region.
   *
   * @public
   */
  trustAnchorId: string | undefined;
}

/**
 * @public
 */
export interface ScalarSubjectRequest {
  /**
   * The unique identifier of the subject.
   *
   * @public
   */
  subjectId: string | undefined;
}

/**
 * A key-value pair you set that identifies a property of the authenticating instance.
 *
 * @public
 */
export interface InstanceProperty {
  /**
   * The ISO-8601 time stamp of when the certificate was last used in a temporary credential request.
   *
   * @public
   */
  seenAt?: Date | undefined;

  /**
   * A list of instanceProperty objects.
   *
   * @public
   */
  properties?: Record<string, string> | undefined;

  /**
   * Indicates whether the temporary credential request was successful.
   *
   * @public
   */
  failed?: boolean | undefined;
}

/**
 * The state of the subject after a read or write operation.
 *
 * @public
 */
export interface SubjectDetail {
  /**
   * The ARN of the resource.
   *
   * @public
   */
  subjectArn?: string | undefined;

  /**
   * The id of the resource
   *
   * @public
   */
  subjectId?: string | undefined;

  /**
   * The enabled status of the subject.
   *
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * The x509 principal identifier of the authenticating certificate.
   *
   * @public
   */
  x509Subject?: string | undefined;

  /**
   * The ISO-8601 timestamp of the last time this subject requested temporary session credentials.
   *
   * @public
   */
  lastSeenAt?: Date | undefined;

  /**
   * The ISO-8601 timestamp when the subject was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The ISO-8601 timestamp when the subject was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * The temporary session credentials vended at the last authenticating call with this subject.
   *
   * @public
   */
  credentials?: CredentialSummary[] | undefined;

  /**
   * The specified instance properties associated with the request.
   *
   * @public
   */
  instanceProperties?: InstanceProperty[] | undefined;
}

/**
 * @public
 */
export interface SubjectDetailResponse {
  /**
   * The state of the subject after a read or write operation.
   *
   * @public
   */
  subject?: SubjectDetail | undefined;
}

/**
 * @public
 */
export interface ListProfilesResponse {
  /**
   * A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results,
   * make the request again with this value.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * A list of profiles.
   *
   * @public
   */
  profiles?: ProfileDetail[] | undefined;
}

/**
 * A summary representation of subjects.
 *
 * @public
 */
export interface SubjectSummary {
  /**
   * The ARN of the resource.
   *
   * @public
   */
  subjectArn?: string | undefined;

  /**
   * The id of the resource.
   *
   * @public
   */
  subjectId?: string | undefined;

  /**
   * The enabled status of the subject.
   *
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * The x509 principal identifier of the authenticating certificate.
   *
   * @public
   */
  x509Subject?: string | undefined;

  /**
   * The ISO-8601 time stamp of when the certificate was last used in a temporary credential request.
   *
   * @public
   */
  lastSeenAt?: Date | undefined;

  /**
   * The ISO-8601 time stamp of when the certificate was first used in a temporary credential request.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The ISO-8601 timestamp when the subject was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListSubjectsResponse {
  /**
   * A list of subjects.
   *
   * @public
   */
  subjects?: SubjectSummary[] | undefined;

  /**
   * A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results,
   * make the request again with this value.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * The ARN of the resource.
   *
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * A list of tags attached to the resource.
   *
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface ListTrustAnchorsResponse {
  /**
   * A token that indicates where the output should continue from, if a previous request did not show all results. To get the next results,
   * make the request again with this value.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * A list of trust anchors.
   *
   * @public
   */
  trustAnchors?: TrustAnchorDetail[] | undefined;
}

/**
 * A notification setting key to reset. A notification setting key includes the event and the channel.
 *
 * @public
 */
export interface NotificationSettingKey {
  /**
   * The notification setting event to reset.
   *
   * @public
   */
  event: NotificationEvent | undefined;

  /**
   * The specified channel of notification.
   *
   * @public
   */
  channel?: NotificationChannel | undefined;
}

/**
 * @public
 */
export interface PutAttributeMappingRequest {
  /**
   * The profile to act on. You can specify one of the following:
   *
   * - The profile ID.
   * - The profile ARN.
   * - The alias ARN of the profile.
   *
   * An ARN must be for a profile in your account and Region.
   *
   * @public
   */
  profileId: string | undefined;

  /**
   * Fields (x509Subject, x509Issuer and x509SAN) within X.509 certificates.
   *
   * @public
   */
  certificateField: CertificateField | undefined;

  /**
   * A list of mapping entries for every supported specifier or sub-field.
   *
   * @public
   */
  mappingRules: MappingRule[] | undefined;
}

/**
 * @public
 */
export interface PutAttributeMappingResponse {
  /**
   * The state of the profile after a read or write operation.
   *
   * @public
   */
  profile: ProfileDetail | undefined;
}

/**
 * @public
 */
export interface UpdateProfileRequest {
  /**
   * The profile to act on. You can specify one of the following:
   *
   * - The profile ID.
   * - The profile ARN.
   * - The alias ARN of the profile.
   *
   * An ARN must be for a profile in your account and Region.
   *
   * @public
   */
  profileId: string | undefined;

  /**
   * The name of the profile.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * A session policy that applies to the trust boundary of the vended session credentials.
   *
   * @public
   */
  sessionPolicy?: string | undefined;

  /**
   * A list of IAM roles that this profile can assume in a temporary credential request.
   *
   * @public
   */
  roleArns?: string[] | undefined;

  /**
   * A list of managed policy ARNs that apply to the vended session credentials.
   *
   * @public
   */
  managedPolicyArns?: string[] | undefined;

  /**
   * Used to determine how long sessions vended using this profile are valid for. See the `Expiration` section of the [CreateSession API
   * documentation](https://docs.aws.amazon.com/rolesanywhere/latest/userguide/authentication-create-session.html#credentials-object) page
   * for more details. In requests, if this value is not provided, the default value will be 3600.
   *
   * @public
   */
  durationSeconds?: number | undefined;

  /**
   * Used to determine if a custom role session name will be accepted in a temporary credential request.
   *
   * @public
   */
  acceptRoleSessionName?: boolean | undefined;

  /**
   * The alias for the profile.
   *
   * You can use this parameter in the following ways:
   *
   * - To set or change the alias, specify the new alias name. After the change, the previous alias ARN no longer identifies the resource.
   *   You can then assign the previous alias to another resource of the same type. A change can take a short time to take effect for
   *   requests that use an alias ARN.
   * - To remove the alias, specify an empty string.
   * - To keep the current alias, omit this parameter.
   *
   * An alias name contains 1 to 256 characters. It must begin with a letter (A-Z or a-z). It can contain only letters (A-Z and a-z),
   * numbers (0-9), underscores (_), hyphens (-), and forward slashes (/). A forward slash can appear only between two other characters, so
   * an alias name can't end with a forward slash or contain two in a row. Alias names that begin with `aws/`, in any combination of
   * uppercase and lowercase letters, are reserved. Alias names are case sensitive.
   *
   * The alias name must be unique among resources of the same type in your account and Region. If another resource of the same type already
   * has the alias, the request fails with a `ValidationException`. An invalid or reserved alias name also causes a `ValidationException`.
   *
   * @public
   */
  aliasName?: string | undefined;

  /**
   * The trusted identity propagation (TIP) settings for the profile. The settings that you specify replace the current settings, and a
   * field that you omit returns to its default. If you omit this parameter, the TIP settings don't change.
   *
   * @public
   */
  tipConfiguration?: TipConfiguration | undefined;
}

/**
 * @public
 */
export interface PutNotificationSettingsRequest {
  /**
   * The unique identifier of the trust anchor.
   *
   * @public
   */
  trustAnchorId: string | undefined;

  /**
   * A list of notification settings to be associated to the trust anchor.
   *
   * @public
   */
  notificationSettings: NotificationSetting[] | undefined;
}

/**
 * @public
 */
export interface PutNotificationSettingsResponse {
  /**
   * The state of the trust anchor after a read or write operation.
   *
   * @public
   */
  trustAnchor: TrustAnchorDetail | undefined;
}

/**
 * @public
 */
export interface ResetNotificationSettingsRequest {
  /**
   * The unique identifier of the trust anchor.
   *
   * @public
   */
  trustAnchorId: string | undefined;

  /**
   * A list of notification setting keys to reset. A notification setting key includes the event and the channel.
   *
   * @public
   */
  notificationSettingKeys: NotificationSettingKey[] | undefined;
}

/**
 * @public
 */
export interface ResetNotificationSettingsResponse {
  /**
   * The state of the trust anchor after a read or write operation.
   *
   * @public
   */
  trustAnchor: TrustAnchorDetail | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The ARN of the resource.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags to attach to the resource.
   *
   * @public
   */
  tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagResourceResponse {}

/**
 * @public
 */
export interface UpdateTrustAnchorRequest {
  /**
   * The trust anchor to act on. You can specify one of the following:
   *
   * - The trust anchor ID.
   * - The trust anchor ARN.
   * - The alias ARN of the trust anchor.
   *
   * An ARN must be for a trust anchor in your account and Region.
   *
   * @public
   */
  trustAnchorId: string | undefined;

  /**
   * The name of the trust anchor.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The trust anchor type and its related certificate data.
   *
   * @public
   */
  source?: Source | undefined;

  /**
   * Specifies whether the trust anchor checks certificate revocation status against CRL distribution points.
   *
   * @public
   */
  crlDpRevocationEnabled?: boolean | undefined;

  /**
   * The alias for the trust anchor.
   *
   * You can use this parameter in the following ways:
   *
   * - To set or change the alias, specify the new alias name. After the change, the previous alias ARN no longer identifies the resource.
   *   You can then assign the previous alias to another resource of the same type. A change can take a short time to take effect for
   *   requests that use an alias ARN.
   * - To remove the alias, specify an empty string.
   * - To keep the current alias, omit this parameter.
   *
   * An alias name contains 1 to 256 characters. It must begin with a letter (A-Z or a-z). It can contain only letters (A-Z and a-z),
   * numbers (0-9), underscores (_), hyphens (-), and forward slashes (/). A forward slash can appear only between two other characters, so
   * an alias name can't end with a forward slash or contain two in a row. Alias names that begin with `aws/`, in any combination of
   * uppercase and lowercase letters, are reserved. Alias names are case sensitive.
   *
   * The alias name must be unique among resources of the same type in your account and Region. If another resource of the same type already
   * has the alias, the request fails with a `ValidationException`. An invalid or reserved alias name also causes a `ValidationException`.
   *
   * @public
   */
  aliasName?: string | undefined;
}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * The ARN of the resource.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * A list of keys. Tag keys are the unique identifiers of tags.
   *
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
