// smithy-typescript generated code
import type { ExceptionOptionType as __ExceptionOptionType } from "@smithy/core/client";

import { AccountServiceException as __BaseException } from "./AccountServiceException";
import type { ValidationExceptionReason } from "./enums";
import type { ValidationExceptionField } from "./models_0";

/**
 * The operation failed because the calling identity doesn't have the minimum required permissions.
 *
 * @public
 */
export class AccessDeniedException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.account#AccessDeniedException";
  readonly name = "AccessDeniedException" as const;
  readonly $fault = "client" as const;
  /**
   * The value populated to the `x-amzn-ErrorType` response header by API Gateway.
   *
   * @public
   */
  errorType?: string | undefined;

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
    this.errorType = opts.errorType;
  }
}

/**
 * The request could not be processed because of a conflict in the current status of the resource. This happens in cases such as the
 * following:
 *
 * - You try to enable a Region that is currently being disabled (in a status of DISABLING).
 * - You try to change an account’s root user email to an email address that is already in use.
 * - The primary contact phone number changes after you call `SendPhoneNumberVerification` and before you call `VerifyPhoneNumber`.
 * - You call `PutMpaConfiguration` or `DeleteMpaConfiguration` while the account has a pending multi-party approval configuration
 *   request.
 *
 * @public
 */
export class ConflictException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.account#ConflictException";
  readonly name = "ConflictException" as const;
  readonly $fault = "client" as const;
  /**
   * The value populated to the `x-amzn-ErrorType` response header by API Gateway.
   *
   * @public
   */
  errorType?: string | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ConflictException, __BaseException>) {
    super({
      name: "ConflictException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ConflictException.prototype);
    this.errorType = opts.errorType;
  }
}

/**
 * The operation failed because of an error internal to Amazon Web Services. Try your operation again later.
 *
 * @public
 */
export class InternalServerException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.account#InternalServerException";
  readonly name = "InternalServerException" as const;
  readonly $fault = "server" as const;
  $retryable = {};
  /**
   * The value populated to the `x-amzn-ErrorType` response header by API Gateway.
   *
   * @public
   */
  errorType?: string | undefined;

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
    this.errorType = opts.errorType;
  }
}

/**
 * The operation failed because it specified a resource that can't be found.
 *
 * @public
 */
export class ResourceNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.account#ResourceNotFoundException";
  readonly name = "ResourceNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * The value populated to the `x-amzn-ErrorType` response header by API Gateway.
   *
   * @public
   */
  errorType?: string | undefined;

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
    this.errorType = opts.errorType;
  }
}

/**
 * The operation failed because it was called too frequently and exceeded a throttle limit.
 *
 * @public
 */
export class TooManyRequestsException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.account#TooManyRequestsException";
  readonly name = "TooManyRequestsException" as const;
  readonly $fault = "client" as const;
  $retryable = {
    throttling: true,
  };
  /**
   * The value populated to the `x-amzn-ErrorType` response header by API Gateway.
   *
   * @public
   */
  errorType?: string | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<TooManyRequestsException, __BaseException>) {
    super({
      name: "TooManyRequestsException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, TooManyRequestsException.prototype);
    this.errorType = opts.errorType;
  }
}

/**
 * The operation failed because one of the input parameters was invalid.
 *
 * @public
 */
export class ValidationException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.account#ValidationException";
  readonly name = "ValidationException" as const;
  readonly $fault = "client" as const;
  /**
   * The reason that validation failed.
   *
   * @public
   */
  reason?: ValidationExceptionReason | undefined;

  /**
   * The field where the invalid entry was detected.
   *
   * @public
   */
  fieldList?: ValidationExceptionField[] | undefined;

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
    this.fieldList = opts.fieldList;
  }
}

/**
 * The operation failed because it specified a resource that is not currently available.
 *
 * @public
 */
export class ResourceUnavailableException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.account#ResourceUnavailableException";
  readonly name = "ResourceUnavailableException" as const;
  readonly $fault = "client" as const;
  /**
   * The value populated to the `x-amzn-ErrorType` response header by API Gateway.
   *
   * @public
   */
  errorType?: string | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ResourceUnavailableException, __BaseException>) {
    super({
      name: "ResourceUnavailableException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ResourceUnavailableException.prototype);
    this.errorType = opts.errorType;
  }
}
