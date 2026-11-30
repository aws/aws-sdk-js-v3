// smithy-typescript generated code
import type { ExceptionOptionType as __ExceptionOptionType } from "@smithy/core/client";

import { AppConfigCloudExtensionServiceException as __BaseException } from "./AppConfigCloudExtensionServiceException";
import type {
  AccessDeniedReason,
  BadGatewayReason,
  ServiceUnavailableReason,
  ThrottlingReason,
  UpgradeRequiredReason,
  ValidationExceptionReason,
} from "./enums";
import type { ValidationError } from "./models_0";

/**
 * Access was denied. The reason says whether AWS Cloud Extensions couldn't authenticate the caller, or a
 * service the Extension calls denied it.
 * @public
 */
export class AccessDeniedException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.appconfigcloudextension#AccessDeniedException";
  readonly name = "AccessDeniedException" as const;
  readonly $fault = "client" as const;
  /**
   * Why access was denied.
   * @public
   */
  reason: AccessDeniedReason | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<AccessDeniedException, __BaseException>) {
    super({
      name: "AccessDeniedException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, AccessDeniedException.prototype);
    this.reason = opts.reason;
  }
}

/**
 * No usable answer came back: from the service AWS Cloud Extensions retrieves its profile from, from the
 * Extension, or from a service the Extension calls. The reason says what to do, such as fixing the profile or
 * role, checking the Extension's settings, or using an earlier version of the Extension.
 * @public
 */
export class BadGatewayException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.appconfigcloudextension#BadGatewayException";
  readonly name = "BadGatewayException" as const;
  readonly $fault = "server" as const;
  /**
   * Why no usable answer came back, and so what to fix.
   * @public
   */
  reason: BadGatewayReason | undefined;

  /**
   * The Extension the request is for, when the reason concerns one.
   * @public
   */
  extension?: string | undefined;

  /**
   * The Extension's version, when the reason concerns one.
   * @public
   */
  version?: string | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<BadGatewayException, __BaseException>) {
    super({
      name: "BadGatewayException",
      $fault: "server",
      ...opts,
    });
    Object.setPrototypeOf(this, BadGatewayException.prototype);
    this.reason = opts.reason;
    this.extension = opts.extension;
    this.version = opts.version;
  }
}

/**
 * An unexpected internal error occurred. Retry the request.
 * @public
 */
export class InternalServerException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.appconfigcloudextension#InternalServerException";
  readonly name = "InternalServerException" as const;
  readonly $fault = "server" as const;
  $retryable = {};
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InternalServerException, __BaseException>) {
    super({
      name: "InternalServerException",
      $fault: "server",
      ...opts,
    });
    Object.setPrototypeOf(this, InternalServerException.prototype);
  }
}

/**
 * The request is part of a chain of calls that loops back through AWS Cloud Extensions.
 * @public
 */
export class LoopDetectedException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.appconfigcloudextension#LoopDetectedException";
  readonly name = "LoopDetectedException" as const;
  readonly $fault = "server" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<LoopDetectedException, __BaseException>) {
    super({
      name: "LoopDetectedException",
      $fault: "server",
      ...opts,
    });
    Object.setPrototypeOf(this, LoopDetectedException.prototype);
  }
}

/**
 * The request body is larger than AWS Cloud Extensions accepts.
 * @public
 */
export class RequestEntityTooLargeException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.appconfigcloudextension#RequestEntityTooLargeException";
  readonly name = "RequestEntityTooLargeException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<RequestEntityTooLargeException, __BaseException>) {
    super({
      name: "RequestEntityTooLargeException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, RequestEntityTooLargeException.prototype);
  }
}

/**
 * AWS Cloud Extensions can't serve the request now. Retry it.
 * @public
 */
export class ServiceUnavailableException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.appconfigcloudextension#ServiceUnavailableException";
  readonly name = "ServiceUnavailableException" as const;
  readonly $fault = "server" as const;
  $retryable = {};
  /**
   * Why the request can't be served now.
   * @public
   */
  reason: ServiceUnavailableReason | undefined;

  /**
   * The Extension the request is for, when the reason concerns one.
   * @public
   */
  extension?: string | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ServiceUnavailableException, __BaseException>) {
    super({
      name: "ServiceUnavailableException",
      $fault: "server",
      ...opts,
    });
    Object.setPrototypeOf(this, ServiceUnavailableException.prototype);
    this.reason = opts.reason;
    this.extension = opts.extension;
  }
}

/**
 * The call was throttled. Retry after the time Retry-After gives, when it is set. The reason says what
 * throttled it.
 * @public
 */
export class ThrottlingException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.appconfigcloudextension#ThrottlingException";
  readonly name = "ThrottlingException" as const;
  readonly $fault = "client" as const;
  $retryable = {
    throttling: true,
  };
  /**
   * What throttled the call.
   * @public
   */
  reason: ThrottlingReason | undefined;

  /**
   * Not set by AWS SDK clients: AWS Cloud Extensions sends the retry delay, in seconds, only in the
   * Retry-After response header.
   * @public
   */
  retryAfterSeconds?: number | undefined;

  /**
   * The Extension the call is for.
   * @public
   */
  extension: string | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ThrottlingException, __BaseException>) {
    super({
      name: "ThrottlingException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ThrottlingException.prototype);
    this.reason = opts.reason;
    this.retryAfterSeconds = opts.retryAfterSeconds;
    this.extension = opts.extension;
  }
}

/**
 * The Extension needs a newer version of AWS Cloud Extensions. Upgrade it, or use an earlier version of the
 * Extension.
 * @public
 */
export class UpgradeRequiredException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.appconfigcloudextension#UpgradeRequiredException";
  readonly name = "UpgradeRequiredException" as const;
  readonly $fault = "client" as const;
  /**
   * What needs the newer version.
   * @public
   */
  reason: UpgradeRequiredReason | undefined;

  /**
   * The Extension the request is for.
   * @public
   */
  extension: string | undefined;

  /**
   * The Extension's version.
   * @public
   */
  version: string | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<UpgradeRequiredException, __BaseException>) {
    super({
      name: "UpgradeRequiredException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, UpgradeRequiredException.prototype);
    this.reason = opts.reason;
    this.extension = opts.extension;
    this.version = opts.version;
  }
}

/**
 * The request does not fit the operation's model. The message describes every failure and may change; read
 * reason and errors to act on them.
 * @public
 */
export class ValidationException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.appconfigcloudextension#ValidationException";
  readonly name = "ValidationException" as const;
  readonly $fault = "client" as const;
  /**
   * Why the request is invalid.
   * @public
   */
  reason: ValidationExceptionReason | undefined;

  /**
   * The failures, when reason is FIELD_VALIDATION_FAILED. A configuration or flag that doesn't exist
   * is a semanticError with problem RESOURCE_NOT_FOUND or FLAG_NOT_FOUND.
   * @public
   */
  errors?: ValidationError[] | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ValidationException, __BaseException>) {
    super({
      name: "ValidationException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ValidationException.prototype);
    this.reason = opts.reason;
    this.errors = opts.errors;
  }
}
