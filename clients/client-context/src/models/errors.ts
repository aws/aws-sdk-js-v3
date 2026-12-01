// smithy-typescript generated code
import type { ExceptionOptionType as __ExceptionOptionType } from "@smithy/core/client";

import { ContextServiceException as __BaseException } from "./ContextServiceException";
import type { ResourceType, ValidationExceptionReason } from "./enums";
import type { ValidationExceptionField } from "./models_0";

/**
 * <p>You don't have sufficient access to perform this operation. Verify that you have permission to perform the operation on the resource.</p>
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
 * <p>The request conflicts with the current state of the resource. Check the resource's current state before you retry the request.</p>
 * @public
 */
export class ConflictException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.context#ConflictException";
  readonly name = "ConflictException" as const;
  readonly $fault = "client" as const;
  /**
   * <p>The ID of the resource that caused the conflict. When several resources caused it, a comma-separated list of their IDs.</p>
   * @public
   */
  resourceId?: string | undefined;

  /**
   * <p>The type of the resource that caused the conflict.</p> <p>Valid values:</p> <ul> <li> <p> <code>agent-context</code> - An agent context.</p> </li> <li> <p> <code>connection</code> - A connection.</p> </li> <li> <p> <code>curation-policy</code> - A curation policy.</p> </li> <li> <p> <code>evaluation</code> - Reserved for future use.</p> </li> <li> <p> <code>ontology</code> - An ontology.</p> </li> <li> <p> <code>ontology-induction</code> - An ontology induction.</p> </li> <li> <p> <code>resource-policy</code> - A resource-based policy.</p> </li> </ul>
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
 * <p>The request failed because of an internal error. Retry the request.</p>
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
 * <p>The specified resource was not found. Check that the ID is correct and that the resource exists in your account and Region.</p>
 * @public
 */
export class ResourceNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.context#ResourceNotFoundException";
  readonly name = "ResourceNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * <p>The ID of the resource that was not found.</p>
   * @public
   */
  resourceId?: string | undefined;

  /**
   * <p>The type of the resource that wasn't found.</p> <p>Valid values:</p> <ul> <li> <p> <code>agent-context</code> - An agent context.</p> </li> <li> <p> <code>connection</code> - A connection.</p> </li> <li> <p> <code>curation-policy</code> - A curation policy.</p> </li> <li> <p> <code>evaluation</code> - Reserved for future use.</p> </li> <li> <p> <code>ontology</code> - An ontology.</p> </li> <li> <p> <code>ontology-induction</code> - An ontology induction.</p> </li> <li> <p> <code>resource-policy</code> - A resource-based policy.</p> </li> </ul>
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
 * <p>The request was denied because it exceeded a request rate quota. Wait, then retry the request.</p>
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
   * <p>The code of the service whose quota throttled the request.</p>
   * @public
   */
  serviceCode?: string | undefined;

  /**
   * <p>The code of the quota that throttled the request.</p>
   * @public
   */
  quotaCode?: string | undefined;

  /**
   * <p>The number of seconds to wait before you retry the request, if AWS Context provides one.</p>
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
 * <p>The input fails to satisfy the constraints of the operation. Correct the input before you retry the request.</p>
 * @public
 */
export class ValidationException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.context#ValidationException";
  readonly name = "ValidationException" as const;
  readonly $fault = "client" as const;
  /**
   * <p>The reason that the input failed validation. Valid values:</p> <ul> <li> <p> <code>unknownOperation</code> - The operation isn't recognized.</p> </li> <li> <p> <code>cannotParse</code> - The request couldn't be parsed.</p> </li> <li> <p> <code>fieldValidationFailed</code> - One or more fields failed validation. <code>fieldList</code> describes them.</p> </li> <li> <p> <code>other</code> - Another reason. <code>message</code> describes it.</p> </li> </ul>
   * @public
   */
  reason: ValidationExceptionReason | undefined;

  /**
   * <p>The fields that failed validation, each with a message that describes why.</p>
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
 * <p>The request would exceed a service quota. Check the quota that <code>quotaCode</code> names, reduce your usage, and then retry the request.</p>
 * @public
 */
export class ServiceQuotaExceededException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.context#ServiceQuotaExceededException";
  readonly name = "ServiceQuotaExceededException" as const;
  readonly $fault = "client" as const;
  /**
   * <p>The code of the quota that the request would exceed.</p>
   * @public
   */
  quotaCode?: string | undefined;

  /**
   * <p>The code of the service that owns the quota.</p>
   * @public
   */
  serviceCode?: string | undefined;

  /**
   * <p>The ID of the resource that the quota applies to.</p>
   * @public
   */
  resourceId?: string | undefined;

  /**
   * <p>The type of the resource that the quota applies to.</p> <p>Valid values:</p> <ul> <li> <p> <code>agent-context</code> - An agent context.</p> </li> <li> <p> <code>connection</code> - A connection.</p> </li> <li> <p> <code>curation-policy</code> - A curation policy.</p> </li> <li> <p> <code>evaluation</code> - Reserved for future use.</p> </li> <li> <p> <code>ontology</code> - An ontology.</p> </li> <li> <p> <code>ontology-induction</code> - An ontology induction.</p> </li> <li> <p> <code>resource-policy</code> - A resource-based policy.</p> </li> </ul>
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
