// smithy-typescript generated code
import type { ExceptionOptionType as __ExceptionOptionType } from "@smithy/core/client";

import { SageMakerServiceException as __BaseException } from "./SageMakerServiceException";

/**
 * You have exceeded an SageMaker resource limit. For example, you might have too many training jobs created.
 *
 * @public
 */
export class ResourceLimitExceeded extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sagemaker#ResourceLimitExceeded";
  readonly name = "ResourceLimitExceeded" as const;
  readonly $fault = "client" as const;
  Message?: string | undefined;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ResourceLimitExceeded, __BaseException>) {
    super({
      name: "ResourceLimitExceeded",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ResourceLimitExceeded.prototype);
    this.Message = opts.Message;
  }
}

/**
 * Resource being access is not found.
 *
 * @public
 */
export class ResourceNotFound extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sagemaker#ResourceNotFound";
  readonly name = "ResourceNotFound" as const;
  readonly $fault = "client" as const;
  Message?: string | undefined;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ResourceNotFound, __BaseException>) {
    super({
      name: "ResourceNotFound",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ResourceNotFound.prototype);
    this.Message = opts.Message;
  }
}

/**
 * There was a conflict when you attempted to modify a SageMaker entity such as an `Experiment` or `Artifact`.
 *
 * @public
 */
export class ConflictException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sagemaker#ConflictException";
  readonly name = "ConflictException" as const;
  readonly $fault = "client" as const;
  Message?: string | undefined;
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
    this.Message = opts.Message;
  }
}

/**
 * Resource being accessed is in use.
 *
 * @public
 */
export class ResourceInUse extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sagemaker#ResourceInUse";
  readonly name = "ResourceInUse" as const;
  readonly $fault = "client" as const;
  Message?: string | undefined;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ResourceInUse, __BaseException>) {
    super({
      name: "ResourceInUse",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ResourceInUse.prototype);
    this.Message = opts.Message;
  }
}

/**
 * The resource that you are trying to create already exists. Use a different resource name, or delete the existing resource before
 * retrying.
 *
 * @public
 */
export class ResourceAlreadyExists extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.sagemaker#ResourceAlreadyExists";
  readonly name = "ResourceAlreadyExists" as const;
  readonly $fault = "client" as const;
  Message?: string | undefined;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ResourceAlreadyExists, __BaseException>) {
    super({
      name: "ResourceAlreadyExists",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ResourceAlreadyExists.prototype);
    this.Message = opts.Message;
  }
}
