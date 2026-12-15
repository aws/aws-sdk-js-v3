// smithy-typescript generated code
import type { ExceptionOptionType as __ExceptionOptionType } from "@smithy/core/client";

import { ECRPUBLICServiceException as __BaseException } from "./ECRPUBLICServiceException";

/**
 * <p>One of the specified repositories is already associated with another repository. A
 *          repository can have only one associated repository. Use
 *          <code>DisassociateRepositories</code> to remove the existing association, then try
 *          again.</p>
 * @public
 */
export class AssociationAlreadyExistsException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#AssociationAlreadyExistsException";
  readonly name = "AssociationAlreadyExistsException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<AssociationAlreadyExistsException, __BaseException>) {
    super({
      name: "AssociationAlreadyExistsException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, AssociationAlreadyExistsException.prototype);
  }
}

/**
 * <p>The specified parameter is invalid. Review the available parameters for the API
 *          request.</p>
 * @public
 */
export class InvalidParameterException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#InvalidParameterException";
  readonly name = "InvalidParameterException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidParameterException, __BaseException>) {
    super({
      name: "InvalidParameterException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidParameterException.prototype);
  }
}

/**
 * <p>The operation didn't succeed because it would have exceeded a service limit for your
 *          account. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/public/public-service-quotas.html">Amazon ECR Public service
 *             quotas</a> in the Amazon Elastic Container Registry Public User Guide.</p>
 * @public
 */
export class LimitExceededException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#LimitExceededException";
  readonly name = "LimitExceededException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<LimitExceededException, __BaseException>) {
    super({
      name: "LimitExceededException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, LimitExceededException.prototype);
  }
}

/**
 * <p>The specified repository can't be found. Check the spelling of the specified repository
 *          and ensure that you're performing operations on the correct registry.</p>
 * @public
 */
export class RepositoryNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#RepositoryNotFoundException";
  readonly name = "RepositoryNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<RepositoryNotFoundException, __BaseException>) {
    super({
      name: "RepositoryNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, RepositoryNotFoundException.prototype);
  }
}

/**
 * <p>These errors are usually caused by a server-side issue. Retry the request. If it
 *          continues to fail, contact Amazon Web Services Support.</p>
 * @public
 */
export class ServerException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#ServerException";
  readonly name = "ServerException" as const;
  readonly $fault = "server" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ServerException, __BaseException>) {
    super({
      name: "ServerException",
      $fault: "server",
      ...opts,
    });
    Object.setPrototypeOf(this, ServerException.prototype);
  }
}

/**
 * <p>The action isn't supported in this Region. Check that the action is available in the
 *          Amazon Web Services Region that you're using, and try again in a supported Region.</p>
 * @public
 */
export class UnsupportedCommandException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#UnsupportedCommandException";
  readonly name = "UnsupportedCommandException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<UnsupportedCommandException, __BaseException>) {
    super({
      name: "UnsupportedCommandException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, UnsupportedCommandException.prototype);
  }
}

/**
 * <p>The specified repositories aren't associated. Check the repository names and types, and
 *          use <code>DescribePremiumRepositories</code> or <code>DescribeRepositories</code> to check
 *          the current association.</p>
 * @public
 */
export class AssociationNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#AssociationNotFoundException";
  readonly name = "AssociationNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<AssociationNotFoundException, __BaseException>) {
    super({
      name: "AssociationNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, AssociationNotFoundException.prototype);
  }
}

/**
 * <p>The registry doesn't exist.</p>
 * @public
 */
export class RegistryNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#RegistryNotFoundException";
  readonly name = "RegistryNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<RegistryNotFoundException, __BaseException>) {
    super({
      name: "RegistryNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, RegistryNotFoundException.prototype);
  }
}

/**
 * <p>You can't delete this image directly because the premium repository is no longer in the
 *          <code>DRAFT</code> state. To remove the image, use <code>SetImageStatus</code> to deprecate
 *          it.</p>
 * @public
 */
export class DeletionNotAllowedException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#DeletionNotAllowedException";
  readonly name = "DeletionNotAllowedException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<DeletionNotAllowedException, __BaseException>) {
    super({
      name: "DeletionNotAllowedException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, DeletionNotAllowedException.prototype);
  }
}

/**
 * <p>The specified layer upload doesn't contain any layer parts.</p>
 * @public
 */
export class EmptyUploadException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#EmptyUploadException";
  readonly name = "EmptyUploadException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<EmptyUploadException, __BaseException>) {
    super({
      name: "EmptyUploadException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, EmptyUploadException.prototype);
  }
}

/**
 * <p>The layer digest calculation performed by Amazon ECR when the image layer doesn't match the
 *          digest specified.</p>
 * @public
 */
export class InvalidLayerException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#InvalidLayerException";
  readonly name = "InvalidLayerException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidLayerException, __BaseException>) {
    super({
      name: "InvalidLayerException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidLayerException.prototype);
  }
}

/**
 * <p>The image layer already exists in the associated repository.</p>
 * @public
 */
export class LayerAlreadyExistsException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#LayerAlreadyExistsException";
  readonly name = "LayerAlreadyExistsException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<LayerAlreadyExistsException, __BaseException>) {
    super({
      name: "LayerAlreadyExistsException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, LayerAlreadyExistsException.prototype);
  }
}

/**
 * <p>Layer parts must be at least 5 MiB in size.</p>
 * @public
 */
export class LayerPartTooSmallException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#LayerPartTooSmallException";
  readonly name = "LayerPartTooSmallException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<LayerPartTooSmallException, __BaseException>) {
    super({
      name: "LayerPartTooSmallException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, LayerPartTooSmallException.prototype);
  }
}

/**
 * <p>The upload can't be found, or the specified upload ID isn't valid for this
 *          repository.</p>
 * @public
 */
export class UploadNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#UploadNotFoundException";
  readonly name = "UploadNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<UploadNotFoundException, __BaseException>) {
    super({
      name: "UploadNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, UploadNotFoundException.prototype);
  }
}

/**
 * <p>Another operation is in progress on the same resource. Wait and then retry the
 *          request.</p>
 * @public
 */
export class ConflictException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#ConflictException";
  readonly name = "ConflictException" as const;
  readonly $fault = "client" as const;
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
  }
}

/**
 * <p>An invalid parameter has been specified. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.</p>
 * @public
 */
export class InvalidTagParameterException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#InvalidTagParameterException";
  readonly name = "InvalidTagParameterException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidTagParameterException, __BaseException>) {
    super({
      name: "InvalidTagParameterException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidTagParameterException.prototype);
  }
}

/**
 * <p>The specified repository already exists in the specified registry. Choose a different
 *          repository name, or use the existing repository.</p>
 * @public
 */
export class RepositoryAlreadyExistsException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#RepositoryAlreadyExistsException";
  readonly name = "RepositoryAlreadyExistsException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<RepositoryAlreadyExistsException, __BaseException>) {
    super({
      name: "RepositoryAlreadyExistsException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, RepositoryAlreadyExistsException.prototype);
  }
}

/**
 * <p>The list of tags on the repository is over the limit. A repository can have up to
 *          50 tags. Remove tags with <code>UntagResource</code>, or specify fewer tags, then
 *          try again.</p>
 * @public
 */
export class TooManyTagsException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#TooManyTagsException";
  readonly name = "TooManyTagsException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<TooManyTagsException, __BaseException>) {
    super({
      name: "TooManyTagsException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, TooManyTagsException.prototype);
  }
}

/**
 * <p>There was an error validating the request. Check the request parameters and try
 *          again.</p>
 * @public
 */
export class ValidationException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#ValidationException";
  readonly name = "ValidationException" as const;
  readonly $fault = "client" as const;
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
  }
}

/**
 * <p>The specified repository contains images. Remove the images from the repository, then
 *          try again. For a free repository, you can also delete the repository and its images with
 *          the <code>force</code> parameter of <code>DeleteRepository</code>.
 *          <code>DeletePremiumRepository</code> doesn't support <code>force</code>.</p>
 * @public
 */
export class RepositoryNotEmptyException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#RepositoryNotEmptyException";
  readonly name = "RepositoryNotEmptyException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<RepositoryNotEmptyException, __BaseException>) {
    super({
      name: "RepositoryNotEmptyException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, RepositoryNotEmptyException.prototype);
  }
}

/**
 * <p>The specified repository and registry combination doesn't have an associated repository
 *          policy. Use <code>SetRepositoryPolicy</code> or <code>SetPremiumRepositoryPolicy</code> to
 *          set a policy on the repository.</p>
 * @public
 */
export class RepositoryPolicyNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#RepositoryPolicyNotFoundException";
  readonly name = "RepositoryPolicyNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<RepositoryPolicyNotFoundException, __BaseException>) {
    super({
      name: "RepositoryPolicyNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, RepositoryPolicyNotFoundException.prototype);
  }
}

/**
 * <p>You don't have an active Amazon Web Services Marketplace entitlement for the specified premium repository, the
 *          repository doesn't exist, or the repository isn't available yet. Check the registry alias
 *          and repository name, and use <code>DescribeEntitledRepositories</code> to list the premium
 *          repositories that you're entitled to.</p>
 * @public
 */
export class EntitlementNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#EntitlementNotFoundException";
  readonly name = "EntitlementNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<EntitlementNotFoundException, __BaseException>) {
    super({
      name: "EntitlementNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, EntitlementNotFoundException.prototype);
  }
}

/**
 * <p>The image requested doesn't exist in the specified repository. Check the image tag or
 *          digest. To list the images in a repository, use <code>DescribeImages</code> or
 *          <code>DescribeImageTags</code>, or for a premium repository that you're entitled to,
 *          <code>DescribeEntitledImages</code> or <code>DescribeEntitledImageTags</code>.</p>
 * @public
 */
export class ImageNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#ImageNotFoundException";
  readonly name = "ImageNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ImageNotFoundException, __BaseException>) {
    super({
      name: "ImageNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ImageNotFoundException.prototype);
  }
}

/**
 * <p>The specified image scan can't be found. Make sure that the image has been
 *          scanned.</p>
 * @public
 */
export class ScanNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#ScanNotFoundException";
  readonly name = "ScanNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ScanNotFoundException, __BaseException>) {
    super({
      name: "ScanNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ScanNotFoundException.prototype);
  }
}

/**
 * <p>The specified publisher report can't be found. Check the report ID, and use
 *          <code>ListPublisherReports</code> to list the available reports.</p>
 * @public
 */
export class PublisherReportNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#PublisherReportNotFoundException";
  readonly name = "PublisherReportNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<PublisherReportNotFoundException, __BaseException>) {
    super({
      name: "PublisherReportNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, PublisherReportNotFoundException.prototype);
  }
}

/**
 * <p>The repository catalog data doesn't exist. Use <code>PutRepositoryCatalogData</code> or
 *          <code>PutPremiumRepositoryCatalogData</code> to set the catalog data for the
 *          repository.</p>
 * @public
 */
export class RepositoryCatalogDataNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#RepositoryCatalogDataNotFoundException";
  readonly name = "RepositoryCatalogDataNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<RepositoryCatalogDataNotFoundException, __BaseException>) {
    super({
      name: "RepositoryCatalogDataNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, RepositoryCatalogDataNotFoundException.prototype);
  }
}

/**
 * <p>The specified image has already been pushed, and there were no changes to the manifest
 *          or image tag after the last push.</p>
 * @public
 */
export class ImageAlreadyExistsException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#ImageAlreadyExistsException";
  readonly name = "ImageAlreadyExistsException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ImageAlreadyExistsException, __BaseException>) {
    super({
      name: "ImageAlreadyExistsException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ImageAlreadyExistsException.prototype);
  }
}

/**
 * <p>The specified image digest doesn't match the digest that Amazon ECR calculated for the
 *          image.</p>
 * @public
 */
export class ImageDigestDoesNotMatchException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#ImageDigestDoesNotMatchException";
  readonly name = "ImageDigestDoesNotMatchException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ImageDigestDoesNotMatchException, __BaseException>) {
    super({
      name: "ImageDigestDoesNotMatchException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ImageDigestDoesNotMatchException.prototype);
  }
}

/**
 * <p>The specified image is tagged with a tag that already exists. The repository is
 *          configured for tag immutability.</p>
 * @public
 */
export class ImageTagAlreadyExistsException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#ImageTagAlreadyExistsException";
  readonly name = "ImageTagAlreadyExistsException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ImageTagAlreadyExistsException, __BaseException>) {
    super({
      name: "ImageTagAlreadyExistsException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ImageTagAlreadyExistsException.prototype);
  }
}

/**
 * <p>The layer part size isn't valid, or the first byte specified isn't consecutive to the
 *          last byte of a previous layer part upload.</p>
 * @public
 */
export class InvalidLayerPartException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#InvalidLayerPartException";
  readonly name = "InvalidLayerPartException" as const;
  readonly $fault = "client" as const;
  /**
   * <p>The Amazon Web Services account ID that's associated with the layer part.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The upload ID that's associated with the layer part.</p>
   * @public
   */
  uploadId?: string | undefined;

  /**
   * <p>The position of the last byte of the layer part.</p>
   * @public
   */
  lastValidByteReceived?: number | undefined;

  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<InvalidLayerPartException, __BaseException>) {
    super({
      name: "InvalidLayerPartException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, InvalidLayerPartException.prototype);
    this.registryId = opts.registryId;
    this.repositoryName = opts.repositoryName;
    this.uploadId = opts.uploadId;
    this.lastValidByteReceived = opts.lastValidByteReceived;
  }
}

/**
 * <p>The specified layers can't be found, or the specified layer isn't valid for this
 *          repository.</p>
 * @public
 */
export class LayersNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#LayersNotFoundException";
  readonly name = "LayersNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<LayersNotFoundException, __BaseException>) {
    super({
      name: "LayersNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, LayersNotFoundException.prototype);
  }
}

/**
 * <p>The manifest list is referencing an image that doesn't exist.</p>
 * @public
 */
export class ReferencedImagesNotFoundException extends __BaseException {
  public static readonly shapeId: string = "com.amazonaws.ecrpublic#ReferencedImagesNotFoundException";
  readonly name = "ReferencedImagesNotFoundException" as const;
  readonly $fault = "client" as const;
  /**
   * @internal
   */
  constructor(opts: __ExceptionOptionType<ReferencedImagesNotFoundException, __BaseException>) {
    super({
      name: "ReferencedImagesNotFoundException",
      $fault: "client",
      ...opts,
    });
    Object.setPrototypeOf(this, ReferencedImagesNotFoundException.prototype);
  }
}
