// smithy-typescript generated code
import type { ExceptionOptionType as __ExceptionOptionType } from "@smithy/core/client";

import { ContextServiceException as __BaseException } from "./ContextServiceException";
import type { ResourceType, ValidationExceptionReason } from "./enums";
import type { ValidationExceptionField } from "./models_0";

/**
 * You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.
 *
 * @public
 */
export class AccessDeniedException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.context#AccessDeniedException";
  readonly name = "AccessDeniedException" as const;
  readonly $fault = "client" as const;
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
  }
}

/**
 * The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.
 *
 * @public
 */
export class ConflictException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.context#ConflictException";
  readonly name = "ConflictException" as const;
  readonly $fault = "client" as const;
  /**
   * The ID of the resource that caused the conflict. When several resources caused it, a comma-separated list of their IDs.
   *
   * @public
   */
  resourceId?: string | undefined;

  /**
   * The type of the resource that caused the conflict.
   *
   * Valid values:
   *
   * - `agent-context` - An agent context.
   * - `connection` - A connection.
   * - `curation-policy` - A curation policy.
   * - `evaluation` - Reserved for future use.
   * - `ontology` - An ontology.
   * - `ontology-induction` - An ontology induction.
   * - `resource-policy` - A resource-based policy.
   *
   * @public
   */
  resourceType?: ResourceType | undefined;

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
    this.resourceId = opts.resourceId;
    this.resourceType = opts.resourceType;
  }
}

/**
 * The request failed because of an internal error. Retry the request.
 *
 * @public
 */
export class InternalServerException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.context#InternalServerException";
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
 * The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.
 *
 * @public
 */
export class ResourceNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.context#ResourceNotFoundException";
  readonly name = "ResourceNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * The ID of the resource that was not found.
   *
   * @public
   */
  resourceId?: string | undefined;

  /**
   * The type of the resource that wasn't found.
   *
   * Valid values:
   *
   * - `agent-context` - An agent context.
   * - `connection` - A connection.
   * - `curation-policy` - A curation policy.
   * - `evaluation` - Reserved for future use.
   * - `ontology` - An ontology.
   * - `ontology-induction` - An ontology induction.
   * - `resource-policy` - A resource-based policy.
   *
   * @public
   */
  resourceType?: ResourceType | undefined;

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
    this.resourceId = opts.resourceId;
    this.resourceType = opts.resourceType;
  }
}

/**
 * The request was denied because it exceeded a request rate quota. Wait, then retry the request.
 *
 * @public
 */
export class ThrottlingException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.context#ThrottlingException";
  readonly name = "ThrottlingException" as const;
  readonly $fault = "client" as const;
  $retryable = {
    throttling: true,
  };
  /**
   * The code of the service whose quota throttled the request.
   *
   * @public
   */
  serviceCode?: string | undefined;

  /**
   * The code of the quota that throttled the request.
   *
   * @public
   */
  quotaCode?: string | undefined;

  /**
   * The number of seconds to wait before you retry the request, if AWS Context provides one.
   *
   * @public
   */
  retryAfterSeconds?: number | undefined;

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
    this.serviceCode = opts.serviceCode;
    this.quotaCode = opts.quotaCode;
    this.retryAfterSeconds = opts.retryAfterSeconds;
  }
}

/**
 * The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.
 *
 * @public
 */
export class ValidationException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.context#ValidationException";
  readonly name = "ValidationException" as const;
  readonly $fault = "client" as const;
  /**
   * The reason that the input failed validation. Valid values:
   *
   * - `unknownOperation` - The operation isn't recognized.
   * - `cannotParse` - The request couldn't be parsed.
   * - `fieldValidationFailed` - One or more fields failed validation. `fieldList` describes them.
   * - `other` - Another reason. `message` describes it.
   *
   * @public
   */
  reason: ValidationExceptionReason | undefined;

  /**
   * The fields that failed validation, each with a message that describes why.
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
 * The request would exceed a service quota. Check the quota that `quotaCode` names, reduce your usage, and then retry the request.
 *
 * @public
 */
export class ServiceQuotaExceededException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.context#ServiceQuotaExceededException";
  readonly name = "ServiceQuotaExceededException" as const;
  readonly $fault = "client" as const;
  /**
   * The code of the quota that the request would exceed.
   *
   * @public
   */
  quotaCode?: string | undefined;

  /**
   * The code of the service that owns the quota.
   *
   * @public
   */
  serviceCode?: string | undefined;

  /**
   * The ID of the resource that the quota applies to.
   *
   * @public
   */
  resourceId?: string | undefined;

  /**
   * The type of the resource that the quota applies to.
   *
   * Valid values:
   *
   * - `agent-context` - An agent context.
   * - `connection` - A connection.
   * - `curation-policy` - A curation policy.
   * - `evaluation` - Reserved for future use.
   * - `ontology` - An ontology.
   * - `ontology-induction` - An ontology induction.
   * - `resource-policy` - A resource-based policy.
   *
   * @public
   */
  resourceType?: ResourceType | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ServiceQuotaExceededException, __BaseException>) {
    super({
      name: "ServiceQuotaExceededException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ServiceQuotaExceededException.prototype);
    this.quotaCode = opts.quotaCode;
    this.serviceCode = opts.serviceCode;
    this.resourceId = opts.resourceId;
    this.resourceType = opts.resourceType;
  }
}
