// smithy-typescript generated code
import type { ExceptionOptionType as __ExceptionOptionType } from "@smithy/core/client";

import type { InvalidAttestationDocumentReason, InvalidWorkloadIdentityConfigurationReason } from "./enums";
import { STSServiceException as __BaseException } from "./STSServiceException";

/**
 * <p>The web identity token that was passed is expired or is not valid. Get a new identity
 *             token from the identity provider and then retry the request.</p>
 * @public
 */
export class ExpiredTokenException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#ExpiredTokenException";
  readonly name = "ExpiredTokenException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ExpiredTokenException, __BaseException>) {
    super({
      name: "ExpiredTokenException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ExpiredTokenException.prototype);
  }
}

/**
 * <p>The request was rejected because the context assertion that was provided is invalid.
 *             This can happen if the context assertion supplied in the <code>ProvidedContexts</code>
 *             parameter is malformed, has expired, or does not match a trusted context provider.</p>
 * @public
 */
export class InvalidContextAssertionException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#InvalidContextAssertionException";
  readonly name = "InvalidContextAssertionException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidContextAssertionException, __BaseException>) {
    super({
      name: "InvalidContextAssertionException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidContextAssertionException.prototype);
  }
}

/**
 * <p>The request was rejected because the policy document was malformed. The error message
 *             describes the specific error.</p>
 * @public
 */
export class MalformedPolicyDocumentException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#MalformedPolicyDocumentException";
  readonly name = "MalformedPolicyDocumentException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<MalformedPolicyDocumentException, __BaseException>) {
    super({
      name: "MalformedPolicyDocumentException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, MalformedPolicyDocumentException.prototype);
  }
}

/**
 * <p>The request was rejected because the session token exceeded the maximum allowed size.
 *             The error message reports the session token size and the maximum allowed size, both in
 *             bytes. Session policies and session tags add to the session token size. For more
 *             information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html">Passing Session Tags in STS</a> in
 *             the <i>IAM User Guide</i>.</p>
 *          <p>You might receive this error even though you meet the individual session policy and
 *             session tag limits. Monitor <code>SessionTokenUtilization</code> to track how close the
 *             session token is to the maximum allowed size. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-limits-entity-length">IAM and STS Entity Character Limits</a> in the <i>IAM User
 *                 Guide</i>.</p>
 * @public
 */
export class PackedPolicyTooLargeException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#PackedPolicyTooLargeException";
  readonly name = "PackedPolicyTooLargeException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<PackedPolicyTooLargeException, __BaseException>) {
    super({
      name: "PackedPolicyTooLargeException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, PackedPolicyTooLargeException.prototype);
  }
}

/**
 * <p>STS is not activated in the requested region for the account that is being asked to
 *             generate credentials. The account administrator must use the IAM console to activate
 *             STS in that region. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html#sts-regions-activate-deactivate">Activating and Deactivating STS in an Amazon Web Services Region</a> in the <i>IAM
 *                 User Guide</i>.</p>
 * @public
 */
export class RegionDisabledException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#RegionDisabledException";
  readonly name = "RegionDisabledException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<RegionDisabledException, __BaseException>) {
    super({
      name: "RegionDisabledException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, RegionDisabledException.prototype);
  }
}

/**
 * <p>The identity provider (IdP) reported that authentication failed. This might be because
 *             the claim is invalid.</p>
 *          <p>If this error is returned for the <code>AssumeRoleWithWebIdentity</code> operation, it
 *             can also mean that the claim has expired or has been explicitly revoked. </p>
 * @public
 */
export class IDPRejectedClaimException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#IDPRejectedClaimException";
  readonly name = "IDPRejectedClaimException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<IDPRejectedClaimException, __BaseException>) {
    super({
      name: "IDPRejectedClaimException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, IDPRejectedClaimException.prototype);
  }
}

/**
 * <p>The web identity token that was passed could not be validated by Amazon Web Services. Get a new
 *             identity token from the identity provider and then retry the request.</p>
 * @public
 */
export class InvalidIdentityTokenException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#InvalidIdentityTokenException";
  readonly name = "InvalidIdentityTokenException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidIdentityTokenException, __BaseException>) {
    super({
      name: "InvalidIdentityTokenException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidIdentityTokenException.prototype);
  }
}

/**
 * <p>The request could not be fulfilled because the identity provider (IDP) that was asked
 *             to verify the incoming identity token could not be reached. This is often a transient
 *             error caused by network conditions. Retry the request a limited number of times so that
 *             you don't exceed the request rate. If the error persists, the identity provider might be
 *             down or not responding.</p>
 * @public
 */
export class IDPCommunicationErrorException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#IDPCommunicationErrorException";
  readonly name = "IDPCommunicationErrorException" as const;
  readonly $fault = "client" as const;
  $retryable = {};
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<IDPCommunicationErrorException, __BaseException>) {
    super({
      name: "IDPCommunicationErrorException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, IDPCommunicationErrorException.prototype);
  }
}

/**
 * <p>The error returned if the message passed to <code>DecodeAuthorizationMessage</code>
 *             was invalid. This can happen if the token contains invalid characters, such as line
 *             breaks, or if the message has expired.</p>
 * @public
 */
export class InvalidAuthorizationMessageException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#InvalidAuthorizationMessageException";
  readonly name = "InvalidAuthorizationMessageException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidAuthorizationMessageException, __BaseException>) {
    super({
      name: "InvalidAuthorizationMessageException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidAuthorizationMessageException.prototype);
  }
}

/**
 * <p>The certificate signing request (CSR) isn't valid. The CSR is blank, isn't a valid
 *             PEM-encoded PKCS #10 request, has a signature that doesn't verify, or uses a key type or key
 *             size that the signer doesn't support. Correct the CSR and then retry the request.</p>
 * @public
 */
export class MalformedCertificateSigningRequestException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#MalformedCertificateSigningRequestException";
  readonly name = "MalformedCertificateSigningRequestException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<MalformedCertificateSigningRequestException, __BaseException>) {
    super({
      name: "MalformedCertificateSigningRequestException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, MalformedCertificateSigningRequestException.prototype);
  }
}

/**
 * <p>The workload identity provider has a signer of the requested type, but no signer in the
 *             Amazon Web Services Region that you sent the request to can sign it right now. This can happen for the
 *             following reasons:</p>
 *          <ul>
 *             <li>
 *                <p>The signer isn't active yet. A newly added signer doesn't start signing until its
 *                     scheduled start time. Retry the request after that time.</p>
 *             </li>
 *             <li>
 *                <p>The certificate authority (CA) that the signer uses for <code>GetCertificate</code>
 *                     can't issue certificates in this Region, for example because you disabled the CA, it
 *                     expired, or it doesn't exist in this Region. Make sure that the signing CA is active and properly configured, or ask your
 *                     administrator to check its status.</p>
 *             </li>
 *             <li>
 *                <p>The account that owns the workload identity provider for <code>GetCertificate</code>
 *                     isn't active. For example, the account is suspended or closed.</p>
 *             </li>
 *          </ul>
 * @public
 */
export class RegionalSignerUnavailableException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#RegionalSignerUnavailableException";
  readonly name = "RegionalSignerUnavailableException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<RegionalSignerUnavailableException, __BaseException>) {
    super({
      name: "RegionalSignerUnavailableException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, RegionalSignerUnavailableException.prototype);
  }
}

/**
 * <p>The workload identity provider for the calling session doesn't have a signer for the type
 *             of credential that you requested. To call <code>GetCertificate</code>, the provider must have
 *             an X.509 signer. To call <code>GetWebIdentityToken</code> with a <code>TokenType</code> of
 *             <code>JWT_SVID</code>, the provider must have a JWT signer. Add a signer of that type to the
 *             provider, or ask your administrator to add one, and then retry the request.</p>
 * @public
 */
export class SignerNotConfiguredException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#SignerNotConfiguredException";
  readonly name = "SignerNotConfiguredException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<SignerNotConfiguredException, __BaseException>) {
    super({
      name: "SignerNotConfiguredException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, SignerNotConfiguredException.prototype);
  }
}

/**
 * <p>The trade-in token provided in the request has expired and can no longer be exchanged
 *             for credentials. Request a new token and retry the operation.</p>
 * @public
 */
export class ExpiredTradeInTokenException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#ExpiredTradeInTokenException";
  readonly name = "ExpiredTradeInTokenException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ExpiredTradeInTokenException, __BaseException>) {
    super({
      name: "ExpiredTradeInTokenException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ExpiredTradeInTokenException.prototype);
  }
}

/**
 * <p>The request was rejected because the requested <code>DurationSeconds</code> is greater
 *             than the remaining lifetime of the calling session. <code>GetScopedCredentials</code>
 *             cannot extend a session beyond its original expiration. Request a duration that is less
 *             than or equal to the calling session's remaining lifetime, or omit
 *             <code>DurationSeconds</code> to inherit it.</p>
 * @public
 */
export class InsufficientSessionLifetimeException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#InsufficientSessionLifetimeException";
  readonly name = "InsufficientSessionLifetimeException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InsufficientSessionLifetimeException, __BaseException>) {
    super({
      name: "InsufficientSessionLifetimeException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InsufficientSessionLifetimeException.prototype);
  }
}

/**
 * <p>The request was rejected because the session used to call
 *         <code>GetScopedCredentials</code> is not a valid session. The calling session's credentials
 *         could not be validated or resolved.</p>
 * @public
 */
export class InvalidSubjectCredentialsException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#InvalidSubjectCredentialsException";
  readonly name = "InvalidSubjectCredentialsException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidSubjectCredentialsException, __BaseException>) {
    super({
      name: "InvalidSubjectCredentialsException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidSubjectCredentialsException.prototype);
  }
}

/**
 * <p>The specified resource doesn't exist, or you don't have access to it. Verify that the
 *             resource identifier is correct and that you have permission to access the resource.</p>
 * @public
 */
export class ResourceNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#ResourceNotFoundException";
  readonly name = "ResourceNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * <p>The identifier of the resource that wasn't found, as you specified it in the
   *             request.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>The type of the resource that wasn't found.</p>
   * @public
   */
  ResourceType?: string | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ResourceNotFoundException, __BaseException>) {
    super({
      name: "ResourceNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ResourceNotFoundException.prototype);
    this.ResourceId = opts.ResourceId;
    this.ResourceType = opts.ResourceType;
  }
}

/**
 * <p>The requested token payload size exceeds the maximum allowed size. Reduce the number of request tags included in the <code>GetWebIdentityToken</code> API call to reduce the token payload size.</p>
 * @public
 */
export class JWTPayloadSizeExceededException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#JWTPayloadSizeExceededException";
  readonly name = "JWTPayloadSizeExceededException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<JWTPayloadSizeExceededException, __BaseException>) {
    super({
      name: "JWTPayloadSizeExceededException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, JWTPayloadSizeExceededException.prototype);
  }
}

/**
 * <p>The outbound web identity federation feature is not enabled for this account. To use
 *             this feature, you must first enable it through the Amazon Web Services Management Console or API.</p>
 * @public
 */
export class OutboundWebIdentityFederationDisabledException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#OutboundWebIdentityFederationDisabledException";
  readonly name = "OutboundWebIdentityFederationDisabledException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<OutboundWebIdentityFederationDisabledException, __BaseException>) {
    super({
      name: "OutboundWebIdentityFederationDisabledException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, OutboundWebIdentityFederationDisabledException.prototype);
  }
}

/**
 * <p>The requested token duration would extend the session beyond its original expiration time.
 *             You cannot use this operation to extend the lifetime of a session beyond what was granted when the session was originally created.</p>
 * @public
 */
export class SessionDurationEscalationException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#SessionDurationEscalationException";
  readonly name = "SessionDurationEscalationException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<SessionDurationEscalationException, __BaseException>) {
    super({
      name: "SessionDurationEscalationException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, SessionDurationEscalationException.prototype);
  }
}

/**
 * <p>Amazon Web Services STS can't use the attestation document in the request. The
 *             <code>reason</code> member says why. Correct the attestation document and then retry the
 *             request.</p>
 * @public
 */
export class InvalidAttestationDocumentException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#InvalidAttestationDocumentException";
  readonly name = "InvalidAttestationDocumentException" as const;
  readonly $fault = "client" as const;
  /**
   * <p>Why Amazon Web Services STS can't use the attestation document. The value is one of the
   *             following:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>providerNotFound</code> – Amazon Web Services STS has no attestation rules for the
   *                     calling service, so the calling service can't attest workloads.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>cannotParse</code> – The document is empty or isn't a single JSON
   *                     object.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>tooLarge</code> – The document is longer than 2,048 characters. This reason
   *                     is also returned when the context assertion built from the document is too
   *                     large to pass to <code>AssumeRole</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>invalidKey</code> – A key isn't in a valid format.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>unexpectedAttestation</code> – The document contains a key that the
   *                     calling service can't attest.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>invalidValue</code> – The document has no keys, or a value is empty,
   *                     isn't of the type that the key expects, or contains characters that aren't
   *                     allowed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>duplicateKey</code> – Two keys are the same when you ignore case. This reason
   *                     is also returned when the document repeats a key that the workload identity
   *                     template uses.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>unresolvedTemplateVariable</code> – The workload identity template uses
   *                     an attested value that the document doesn't contain.</p>
   *             </li>
   *          </ul>
   * @public
   */
  reason: InvalidAttestationDocumentReason | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidAttestationDocumentException, __BaseException>) {
    super({
      name: "InvalidAttestationDocumentException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidAttestationDocumentException.prototype);
    this.reason = opts.reason;
  }
}

/**
 * <p>Amazon Web Services STS can't issue a workload identity context because the workload identity
 *             template or workload identity provider has a configuration that Amazon Web Services STS can't use, or
 *             that doesn't work with the values in the request. The <code>reason</code> member says
 *             why. Ask the administrator of the resource to correct it, and then retry the
 *             request.</p>
 * @public
 */
export class InvalidWorkloadIdentityConfigurationException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sts#InvalidWorkloadIdentityConfigurationException";
  readonly name = "InvalidWorkloadIdentityConfigurationException" as const;
  readonly $fault = "client" as const;
  /**
   * <p>Why Amazon Web Services STS can't issue the context. The value is one of the following:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>unrenderableTemplate</code> – Amazon Web Services STS can't build a valid workload
   *                     identifier. For example, the template uses a condition key that isn't available
   *                     for the request or that has more than one value, a value isn't a valid path
   *                     segment, or the domain of the workload identity provider isn't a valid trust
   *                     domain.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>identifierTooLarge</code> – The workload identifier is longer than 256
   *                     characters.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>caseOnlyDuplicateTagKeys</code> – The template has tag keys that differ
   *                     only in case.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>unsupportedTagKeyCharacters</code> – A tag key on the template contains
   *                     a character that Amazon Web Services STS doesn't support.</p>
   *             </li>
   *          </ul>
   * @public
   */
  reason: InvalidWorkloadIdentityConfigurationReason | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidWorkloadIdentityConfigurationException, __BaseException>) {
    super({
      name: "InvalidWorkloadIdentityConfigurationException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidWorkloadIdentityConfigurationException.prototype);
    this.reason = opts.reason;
  }
}
