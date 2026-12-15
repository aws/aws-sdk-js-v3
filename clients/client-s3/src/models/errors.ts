// smithy-typescript generated code
import type { ExceptionOptionType as __ExceptionOptionType } from "@smithy/core/client";

import type { IntelligentTieringAccessTier, StorageClass } from "./enums";
import { S3ServiceException as __BaseException } from "./S3ServiceException";

/**
 * <p>The specified multipart upload does not exist. The upload ID might be invalid, or the multipart
 *       upload might have been aborted or completed.</p>
 * @public
 */
export class NoSuchUpload extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#NoSuchUpload";
  readonly name = "NoSuchUpload" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<NoSuchUpload, __BaseException>) {
    super({
      name: "NoSuchUpload",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, NoSuchUpload.prototype);
  }
}

/**
 * <p>
 *       You might receive this error for several reasons. For details, see the description of this API
 *       operation.</p>
 * @public
 */
export class AccessDenied extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#AccessDenied";
  readonly name = "AccessDenied" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<AccessDenied, __BaseException>) {
    super({
      name: "AccessDenied",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, AccessDenied.prototype);
  }
}

/**
 * <p>The source object of the COPY action is not in the active tier and is only stored in Amazon S3
 *       Glacier.</p>
 * @public
 */
export class ObjectNotInActiveTierError extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#ObjectNotInActiveTierError";
  readonly name = "ObjectNotInActiveTierError" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ObjectNotInActiveTierError, __BaseException>) {
    super({
      name: "ObjectNotInActiveTierError",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ObjectNotInActiveTierError.prototype);
  }
}

/**
 * <p>The requested bucket name is not available. The bucket namespace is shared by all users of the
 *       system. Select a different name and try again.</p>
 * @public
 */
export class BucketAlreadyExists extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#BucketAlreadyExists";
  readonly name = "BucketAlreadyExists" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<BucketAlreadyExists, __BaseException>) {
    super({
      name: "BucketAlreadyExists",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, BucketAlreadyExists.prototype);
  }
}

/**
 * <p>The bucket you tried to create already exists, and you own it. Amazon S3 returns this error in all Amazon Web Services
 *       Regions except in the North Virginia Region. For legacy compatibility, if you re-create an existing
 *       bucket that you already own in the North Virginia Region, Amazon S3 returns 200 OK and resets the bucket
 *       access control lists (ACLs).</p>
 * @public
 */
export class BucketAlreadyOwnedByYou extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#BucketAlreadyOwnedByYou";
  readonly name = "BucketAlreadyOwnedByYou" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<BucketAlreadyOwnedByYou, __BaseException>) {
    super({
      name: "BucketAlreadyOwnedByYou",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, BucketAlreadyOwnedByYou.prototype);
  }
}

/**
 * <p>The specified bucket does not exist.</p>
 * @public
 */
export class NoSuchBucket extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#NoSuchBucket";
  readonly name = "NoSuchBucket" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<NoSuchBucket, __BaseException>) {
    super({
      name: "NoSuchBucket",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, NoSuchBucket.prototype);
  }
}

/**
 * <p>The specified key does not exist.</p>
 * @public
 */
export class NoSuchKey extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#NoSuchKey";
  readonly name = "NoSuchKey" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<NoSuchKey, __BaseException>) {
    super({
      name: "NoSuchKey",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, NoSuchKey.prototype);
  }
}

/**
 * <p>Object is archived and inaccessible until restored. Use <code>GetObject</code> to retrieve once
 *       restored.</p>
 *          <p>If the object you are retrieving is stored in the S3 Glacier Flexible Retrieval storage class, the
 *       S3 Glacier Deep Archive storage class, the S3 Intelligent-Tiering Archive Access tier, or the
 *       S3 Intelligent-Tiering Deep Archive Access tier, before you can retrieve the object you must first restore a copy
 *       using <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_RestoreObject.html">RestoreObject</a>. Otherwise, this operation returns an <code>InvalidObjectState</code> error. For
 *       information about restoring archived objects, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/restoring-objects.html">Restoring Archived Objects</a> in the
 *         <i>Amazon S3 User Guide</i>.</p>
 * @public
 */
export class InvalidObjectState extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#InvalidObjectState";
  readonly name = "InvalidObjectState" as const;
  readonly $fault = "client" as const;
  StorageClass?: StorageClass | undefined;
  AccessTier?: IntelligentTieringAccessTier | undefined;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidObjectState, __BaseException>) {
    super({
      name: "InvalidObjectState",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidObjectState.prototype);
    this.StorageClass = opts.StorageClass;
    this.AccessTier = opts.AccessTier;
  }
}

/**
 * <p>The specified annotation does not exist on this object.</p>
 * @public
 */
export class NoSuchAnnotation extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#NoSuchAnnotation";
  readonly name = "NoSuchAnnotation" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<NoSuchAnnotation, __BaseException>) {
    super({
      name: "NoSuchAnnotation",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, NoSuchAnnotation.prototype);
  }
}

/**
 * <p>The specified multipart upload part does not exist. Either the part has not been
 *       uploaded, or the part number exceeds the number of parts in the completed object.</p>
 * @public
 */
export class NoSuchPart extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#NoSuchPart";
  readonly name = "NoSuchPart" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<NoSuchPart, __BaseException>) {
    super({
      name: "NoSuchPart",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, NoSuchPart.prototype);
  }
}

/**
 * <p>The specified content does not exist.</p>
 * @public
 */
export class NotFound extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#NotFound";
  readonly name = "NotFound" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<NotFound, __BaseException>) {
    super({
      name: "NotFound",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, NotFound.prototype);
  }
}

/**
 * <p>The annotation prefix you provided is invalid.</p>
 * @public
 */
export class InvalidPrefix extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#InvalidPrefix";
  readonly name = "InvalidPrefix" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidPrefix, __BaseException>) {
    super({
      name: "InvalidPrefix",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidPrefix.prototype);
  }
}

/**
 * <p> The existing object was created with a different encryption type. Subsequent write requests must
 *       include the appropriate encryption parameters in the request or while creating the session. </p>
 * @public
 */
export class EncryptionTypeMismatch extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#EncryptionTypeMismatch";
  readonly name = "EncryptionTypeMismatch" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<EncryptionTypeMismatch, __BaseException>) {
    super({
      name: "EncryptionTypeMismatch",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, EncryptionTypeMismatch.prototype);
  }
}

/**
 * <p>A parameter or header in your request isn't valid. For details, see the description of this API
 *       operation.</p>
 * @public
 */
export class InvalidRequest extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#InvalidRequest";
  readonly name = "InvalidRequest" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidRequest, __BaseException>) {
    super({
      name: "InvalidRequest",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidRequest.prototype);
  }
}

/**
 * <p> The write offset value that you specified does not match the current object size. </p>
 * @public
 */
export class InvalidWriteOffset extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#InvalidWriteOffset";
  readonly name = "InvalidWriteOffset" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidWriteOffset, __BaseException>) {
    super({
      name: "InvalidWriteOffset",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidWriteOffset.prototype);
  }
}

/**
 * <p> You have attempted to add more parts than the maximum of 10000 that are allowed for this object.
 *       You can use the CopyObject operation to copy this object to another and then add more data to the newly
 *       copied object. </p>
 * @public
 */
export class TooManyParts extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#TooManyParts";
  readonly name = "TooManyParts" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<TooManyParts, __BaseException>) {
    super({
      name: "TooManyParts",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, TooManyParts.prototype);
  }
}

/**
 * <p>The request would exceed the maximum number of annotations allowed per object.</p>
 * @public
 */
export class AnnotationLimitExceeded extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#AnnotationLimitExceeded";
  readonly name = "AnnotationLimitExceeded" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<AnnotationLimitExceeded, __BaseException>) {
    super({
      name: "AnnotationLimitExceeded",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, AnnotationLimitExceeded.prototype);
  }
}

/**
 * <p>The annotation name exceeds 512 bytes.</p>
 * @public
 */
export class AnnotationNameTooLong extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#AnnotationNameTooLong";
  readonly name = "AnnotationNameTooLong" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<AnnotationNameTooLong, __BaseException>) {
    super({
      name: "AnnotationNameTooLong",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, AnnotationNameTooLong.prototype);
  }
}

/**
 * <p>The annotation name you provided is invalid.</p>
 * @public
 */
export class InvalidAnnotationName extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#InvalidAnnotationName";
  readonly name = "InvalidAnnotationName" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidAnnotationName, __BaseException>) {
    super({
      name: "InvalidAnnotationName",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidAnnotationName.prototype);
  }
}

/**
 * <p>The annotation payload is not valid UTF-8 encoded text.</p>
 * @public
 */
export class UnsupportedMediaType extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#UnsupportedMediaType";
  readonly name = "UnsupportedMediaType" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<UnsupportedMediaType, __BaseException>) {
    super({
      name: "UnsupportedMediaType",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, UnsupportedMediaType.prototype);
  }
}

/**
 * <p>Parameters on this idempotent request are inconsistent with parameters used in previous request(s). </p>
 *          <p>For a list of error codes and more information on Amazon S3 errors, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/ErrorResponses.html#ErrorCodeList">Error codes</a>.</p>
 *          <note>
 *             <p>Idempotency ensures that an API request completes no more than one time. With an idempotent
 *         request, if the original request completes successfully, any subsequent retries complete successfully
 *         without performing any further actions.</p>
 *          </note>
 * @public
 */
export class IdempotencyParameterMismatch extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#IdempotencyParameterMismatch";
  readonly name = "IdempotencyParameterMismatch" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<IdempotencyParameterMismatch, __BaseException>) {
    super({
      name: "IdempotencyParameterMismatch",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, IdempotencyParameterMismatch.prototype);
  }
}

/**
 * <p>This action is not allowed against this storage tier.</p>
 * @public
 */
export class ObjectAlreadyInActiveTierError extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.s3#ObjectAlreadyInActiveTierError";
  readonly name = "ObjectAlreadyInActiveTierError" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ObjectAlreadyInActiveTierError, __BaseException>) {
    super({
      name: "ObjectAlreadyInActiveTierError",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ObjectAlreadyInActiveTierError.prototype);
  }
}
