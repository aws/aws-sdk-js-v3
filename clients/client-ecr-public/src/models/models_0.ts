// smithy-typescript generated code
import type {
  FindingSeverity,
  ImageFailureCode,
  ImageStatus,
  LayerAvailability,
  LayerFailureCode,
  PublisherReportGranularity,
  PublisherReportType,
  RegistryAliasStatus,
  RegistryPremiumStatus,
  RepositoryArtifactType,
  RepositoryBadge,
  RepositoryCategory,
  RepositoryState,
  RepositoryType,
  ScanStatus,
} from "./enums";

/**
 * An object that identifies a repository that's associated with another repository.
 *
 * @public
 */
export interface AssociatedRepository {
  /**
   * The name of the associated repository.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The type of the associated repository.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;
}

/**
 * @public
 */
export interface AssociateRepositoriesRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the repositories to associate. If you do
   * not specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access through
   * a repository policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the source repository.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the source repository. Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  repositoryType: RepositoryType | undefined;

  /**
   * The name of the repository to associate with the source repository.
   *
   * @public
   */
  associatedRepositoryName: string | undefined;

  /**
   * The type of the repository to associate with the source repository. This must be different from the type of the source repository.
   * Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  associatedRepositoryType: RepositoryType | undefined;
}

/**
 * @public
 */
export interface AssociateRepositoriesResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the source repository.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The type of the source repository.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The name of the repository that's associated with the source repository.
   *
   * @public
   */
  associatedRepositoryName?: string | undefined;

  /**
   * The type of the repository that's associated with the source repository.
   *
   * @public
   */
  associatedRepositoryType?: RepositoryType | undefined;
}

/**
 * An authorization token data object that corresponds to a public registry.
 *
 * @public
 */
export interface AuthorizationData {
  /**
   * A base64-encoded string that contains authorization data for a public Amazon ECR registry. When the string is decoded, it's presented
   * in the format `user:password` for public registry authentication using `docker login`.
   *
   * @public
   */
  authorizationToken?: string | undefined;

  /**
   * The Unix time in seconds and milliseconds when the authorization token expires. Authorization tokens are valid for 12 hours.
   *
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface BatchCheckLayerAvailabilityRequest {
  /**
   * The Amazon Web Services account ID, or registry alias, associated with the public registry that contains the image layers to check. If
   * you do not specify a registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository that's associated with the image layers to check.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the repository. If you don't specify a type, Amazon ECR uses `FREE`. Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The digests of the image layers to check.
   *
   * @public
   */
  layerDigests: string[] | undefined;
}

/**
 * An object that represents an Amazon ECR image layer failure.
 *
 * @public
 */
export interface LayerFailure {
  /**
   * The layer digest that's associated with the failure.
   *
   * @public
   */
  layerDigest?: string | undefined;

  /**
   * The failure code that's associated with the failure.
   *
   * @public
   */
  failureCode?: LayerFailureCode | undefined;

  /**
   * The reason for the failure.
   *
   * @public
   */
  failureReason?: string | undefined;
}

/**
 * An object that represents an Amazon ECR image layer.
 *
 * @public
 */
export interface Layer {
  /**
   * The `sha256` digest of the image layer.
   *
   * @public
   */
  layerDigest?: string | undefined;

  /**
   * The availability status of the image layer.
   *
   * @public
   */
  layerAvailability?: LayerAvailability | undefined;

  /**
   * The size, in bytes, of the image layer.
   *
   * @public
   */
  layerSize?: number | undefined;

  /**
   * The media type of the layer, such as `application/vnd.docker.image.rootfs.diff.tar.gzip` or
   * `application/vnd.oci.image.layer.v1.tar+gzip`.
   *
   * @public
   */
  mediaType?: string | undefined;
}

/**
 * @public
 */
export interface BatchCheckLayerAvailabilityResponse {
  /**
   * A list of image layer objects that correspond to the image layer references in the request.
   *
   * @public
   */
  layers?: Layer[] | undefined;

  /**
   * Any failures associated with the call.
   *
   * @public
   */
  failures?: LayerFailure[] | undefined;
}

/**
 * An object with identifying information for an Amazon ECR image.
 *
 * @public
 */
export interface ImageIdentifier {
  /**
   * The `sha256` digest of the image manifest.
   *
   * @public
   */
  imageDigest?: string | undefined;

  /**
   * The tag that's used for the image.
   *
   * @public
   */
  imageTag?: string | undefined;
}

/**
 * @public
 */
export interface BatchDeleteImageRequest {
  /**
   * The Amazon Web Services account ID, or registry alias, that's associated with the registry that contains the image to delete. If you do
   * not specify a registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The repository in a public registry that contains the image to delete.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the repository. If you don't specify a type, Amazon ECR uses `FREE`. Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * A list of image ID references that correspond to images to delete. The format of the `imageIds` reference is `imageTag=tag` or
   * `imageDigest=digest`.
   *
   * @public
   */
  imageIds: ImageIdentifier[] | undefined;
}

/**
 * An object that represents an Amazon ECR image failure.
 *
 * @public
 */
export interface ImageFailure {
  /**
   * The image ID that's associated with the failure.
   *
   * @public
   */
  imageId?: ImageIdentifier | undefined;

  /**
   * The code that's associated with the failure.
   *
   * @public
   */
  failureCode?: ImageFailureCode | undefined;

  /**
   * The reason for the failure.
   *
   * @public
   */
  failureReason?: string | undefined;
}

/**
 * @public
 */
export interface BatchDeleteImageResponse {
  /**
   * The image IDs of the deleted images.
   *
   * @public
   */
  imageIds?: ImageIdentifier[] | undefined;

  /**
   * Any failures associated with the call.
   *
   * @public
   */
  failures?: ImageFailure[] | undefined;
}

/**
 * @public
 */
export interface CompleteLayerUploadRequest {
  /**
   * The Amazon Web Services account ID, or registry alias, associated with the registry where layers are uploaded. If you do not specify a
   * registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository in a public registry to associate with the image layer.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the repository. If you don't specify a type, Amazon ECR uses `FREE`. Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The upload ID from a previous `InitiateLayerUpload` operation to associate with the image layer.
   *
   * @public
   */
  uploadId: string | undefined;

  /**
   * The `sha256` digest of the image layer.
   *
   * @public
   */
  layerDigests: string[] | undefined;
}

/**
 * @public
 */
export interface CompleteLayerUploadResponse {
  /**
   * The public registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The type of the repository.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The upload ID that's associated with the layer.
   *
   * @public
   */
  uploadId?: string | undefined;

  /**
   * The `sha256` digest of the image layer.
   *
   * @public
   */
  layerDigest?: string | undefined;
}

/**
 * An object that contains details about the container image involved in a finding.
 *
 * @public
 */
export interface ContainerImageDetails {
  /**
   * The architecture of the image.
   *
   * @public
   */
  architecture?: string | undefined;

  /**
   * The image author.
   *
   * @public
   */
  author?: string | undefined;

  /**
   * The digest of the image.
   *
   * @public
   */
  imageHash?: string | undefined;

  /**
   * The image tags that are associated with the image.
   *
   * @public
   */
  imageTags?: string[] | undefined;

  /**
   * The platform of the image.
   *
   * @public
   */
  platform?: string | undefined;

  /**
   * The date and time the image was pushed.
   *
   * @public
   */
  pushedAt?: Date | undefined;

  /**
   * The registry that the image is in.
   *
   * @public
   */
  registry?: string | undefined;

  /**
   * The name of the repository that the image is in.
   *
   * @public
   */
  repositoryName?: string | undefined;
}

/**
 * An object that contains the catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.
 *
 * @public
 */
export interface RepositoryCatalogDataInput {
  /**
   * A short description of the contents of the repository. This text appears in both the image details and also when searching for
   * repositories on the Amazon ECR Public Gallery.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The system architecture that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following
   * supported architectures appear as badges on the repository and are used as search filters.
   *
   * > **Note:** If an unsupported tag is added to your repository catalog data, it's associated with the repository and can be retrieved
   * > using the API but isn't discoverable in the Amazon ECR Public Gallery.
   *
   * - `ARM`
   * - `ARM 64`
   * - `x86`
   * - `x86-64`
   *
   * @public
   */
  architectures?: string[] | undefined;

  /**
   * The operating systems that the images in the repository are compatible with. On the Amazon ECR Public Gallery, the following supported
   * operating systems appear as badges on the repository and are used as search filters.
   *
   * > **Note:** If an unsupported tag is added to your repository catalog data, it's associated with the repository and can be retrieved
   * > using the API but isn't discoverable in the Amazon ECR Public Gallery.
   *
   * - `Linux`
   * - `Windows`
   *
   * @public
   */
  operatingSystems?: string[] | undefined;

  /**
   * The base64-encoded repository logo payload.
   *
   * > **Note:** The repository logo is only publicly visible in the Amazon ECR Public Gallery for verified accounts.
   *
   * @public
   */
  logoImageBlob?: Uint8Array | undefined;

  /**
   * A detailed description of the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The text must be in
   * markdown format.
   *
   * @public
   */
  aboutText?: string | undefined;

  /**
   * Detailed information about how to use the contents of the repository. It's publicly visible in the Amazon ECR Public Gallery. The usage
   * text provides context, support information, and additional usage details for users of the repository. The text must be in markdown
   * format.
   *
   * @public
   */
  usageText?: string | undefined;

  /**
   * The categories that the repository belongs to in the Amazon ECR Public Gallery. You can specify up to three categories, and each
   * category can only be specified once.
   *
   * @public
   */
  categories?: RepositoryCategory[] | undefined;
}

/**
 * The metadata that you apply to a resource to help you categorize and organize them. Each tag consists of a key and an optional value.
 * You define both. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256
 * characters.
 *
 * @public
 */
export interface Tag {
  /**
   * One part of a key-value pair that make up a tag. A `key` is a general label that acts like a category for more specific tag values.
   *
   * @public
   */
  Key?: string | undefined;

  /**
   * The optional part of a key-value pair that make up a tag. A `value` acts as a descriptor within a tag category (key).
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * @public
 */
export interface CreatePremiumRepositoryRequest {
  /**
   * The name to use for the premium repository. You can specify the name on its own (for example `nginx-web-app`) or prepend a namespace to
   * group the repository into a category (for example `project-a/nginx-web-app`). You can give a premium repository the same name as a free
   * repository in the same registry.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The details about the premium repository that are publicly visible in the Amazon ECR Public Gallery. A premium repository is listed in
   * the Amazon ECR Public Gallery when it's `AVAILABLE` and at least one of its Amazon Web Services Marketplace products is public.
   *
   * @public
   */
  catalogData?: RepositoryCatalogDataInput | undefined;

  /**
   * The list of Amazon Web Services Marketplace product IDs for the premium repository. You can specify from one to five product IDs. Your
   * account must own each product, and each product must have an Amazon ECR Public Premium delivery option. You can't specify the same
   * product ID more than once.
   *
   * @public
   */
  marketplaceProducts: string[] | undefined;

  /**
   * The metadata that you apply to the premium repository to help categorize and organize your repositories. Each tag consists of a key and
   * an optional value. You define both of them. Tag keys can have a maximum character length of 128 characters, and tag values can have a
   * maximum length of 256 characters.
   *
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * The catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.
 *
 * @public
 */
export interface RepositoryCatalogData {
  /**
   * The short description of the repository.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The architecture tags that are associated with the repository.
   *
   * > **Note:** Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For more information, see
   * > `RepositoryCatalogDataInput`.
   *
   * @public
   */
  architectures?: string[] | undefined;

  /**
   * The operating system tags that are associated with the repository.
   *
   * > **Note:** Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For more information, see
   * > `RepositoryCatalogDataInput`.
   *
   * @public
   */
  operatingSystems?: string[] | undefined;

  /**
   * The URL that contains the logo that's associated with the repository.
   *
   * @public
   */
  logoUrl?: string | undefined;

  /**
   * The longform description of the contents of the repository. This text appears in the repository details on the Amazon ECR Public
   * Gallery.
   *
   * @public
   */
  aboutText?: string | undefined;

  /**
   * The longform usage details of the contents of the repository. The usage text provides context for users of the repository.
   *
   * @public
   */
  usageText?: string | undefined;

  /**
   * Indicates whether the repository is certified by Amazon Web Services Marketplace.
   *
   * @public
   */
  marketplaceCertified?: boolean | undefined;

  /**
   * The categories that the repository belongs to in the Amazon ECR Public Gallery.
   *
   * @public
   */
  categories?: RepositoryCategory[] | undefined;

  /**
   * The badges that apply to the repository, such as `FIPS` or `SBOM`.
   *
   * @public
   */
  badges?: RepositoryBadge[] | undefined;

  /**
   * The types of artifacts that the repository contains, such as `IMAGE` or `HELM`.
   *
   * @public
   */
  artifactTypes?: RepositoryArtifactType[] | undefined;
}

/**
 * An object that represents a premium repository.
 *
 * @public
 */
export interface PremiumRepository {
  /**
   * The ARN for the premium repository. The ARN has the format `arn:aws:ecr-public::012345678910:premium-repository/repository-name`.
   *
   * @public
   */
  repositoryArn?: string | undefined;

  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the premium repository.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the premium repository.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The URI of the premium repository. You can use this URI for image `push` and `pull` operations.
   *
   * @public
   */
  repositoryUri?: string | undefined;

  /**
   * The date and time, in JavaScript date format, when the premium repository was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The Amazon Web Services Marketplace product IDs for the premium repository.
   *
   * @public
   */
  marketplaceProducts?: string[] | undefined;

  /**
   * The repositories that are associated with the premium repository.
   *
   * @public
   */
  associatedRepositories?: AssociatedRepository[] | undefined;

  /**
   * The state of the premium repository. A premium repository in the `DRAFT` state is only accessible to you. A premium repository in the
   * `AVAILABLE` state is listed in the Amazon ECR Public Gallery when at least one of its Amazon Web Services Marketplace products is
   * public. A premium repository in the `HIDDEN` state isn't listed in the Amazon ECR Public Gallery, but buyers with an active entitlement
   * can still pull from it.
   *
   * @public
   */
  state?: RepositoryState | undefined;
}

/**
 * @public
 */
export interface CreatePremiumRepositoryResponse {
  /**
   * The premium repository that was created.
   *
   * @public
   */
  premiumRepository?: PremiumRepository | undefined;

  /**
   * The catalog data for the premium repository that was created.
   *
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * @public
 */
export interface CreateRepositoryRequest {
  /**
   * The name to use for the repository. This appears publicly in the Amazon ECR Public Gallery. The repository name can be specified on its
   * own (for example `nginx-web-app`) or prepended with a namespace to group the repository into a category (for example
   * `project-a/nginx-web-app`).
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The details about the repository that are publicly visible in the Amazon ECR Public Gallery.
   *
   * @public
   */
  catalogData?: RepositoryCatalogDataInput | undefined;

  /**
   * The metadata that you apply to each repository to help categorize and organize your repositories. Each tag consists of a key and an
   * optional value. You define both of them. Tag keys can have a maximum character length of 128 characters, and tag values can have a
   * maximum length of 256 characters.
   *
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * An object representing a repository.
 *
 * @public
 */
export interface Repository {
  /**
   * The Amazon Resource Name (ARN) that identifies the repository. The ARN contains the `arn:aws:ecr` namespace, followed by the region of
   * the repository, Amazon Web Services account ID of the repository owner, repository namespace, and repository name. For example,
   * `arn:aws:ecr:region:012345678910:repository/test`.
   *
   * @public
   */
  repositoryArn?: string | undefined;

  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the repository.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The URI for the repository. You can use this URI for container image `push` and `pull` operations.
   *
   * @public
   */
  repositoryUri?: string | undefined;

  /**
   * The date and time, in JavaScript date format, when the repository was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The repositories that are associated with this repository.
   *
   * @public
   */
  associatedRepositories?: AssociatedRepository[] | undefined;
}

/**
 * @public
 */
export interface CreateRepositoryResponse {
  /**
   * The repository that was created.
   *
   * @public
   */
  repository?: Repository | undefined;

  /**
   * The catalog data for the repository that was created.
   *
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * Contains a CVSS score for a finding, including the base score, scoring vector, CVSS version, and the source of the score.
 *
 * @public
 */
export interface CvssScore {
  /**
   * The base CVSS score that's used for the finding.
   *
   * @public
   */
  baseScore?: number | undefined;

  /**
   * The vector string of the CVSS score.
   *
   * @public
   */
  scoringVector?: string | undefined;

  /**
   * The source of the CVSS score.
   *
   * @public
   */
  source?: string | undefined;

  /**
   * The version of CVSS that's used for the score.
   *
   * @public
   */
  version?: string | undefined;
}

/**
 * Details about an adjustment that Amazon Inspector made to the CVSS score of a finding.
 *
 * @public
 */
export interface CvssScoreAdjustment {
  /**
   * The metric that was used to adjust the CVSS score.
   *
   * @public
   */
  metric?: string | undefined;

  /**
   * The reason that the CVSS score was adjusted.
   *
   * @public
   */
  reason?: string | undefined;
}

/**
 * Contains the CVSS score that Amazon Inspector used for a finding, including its scoring vector, version, source, and any adjustments.
 *
 * @public
 */
export interface CvssScoreDetails {
  /**
   * An object that contains details about the adjustments to the CVSS score.
   *
   * @public
   */
  adjustments?: CvssScoreAdjustment[] | undefined;

  /**
   * The CVSS score.
   *
   * @public
   */
  score?: number | undefined;

  /**
   * The source of the CVSS data.
   *
   * @public
   */
  scoreSource?: string | undefined;

  /**
   * The vector for the CVSS score.
   *
   * @public
   */
  scoringVector?: string | undefined;

  /**
   * The CVSS version that's used in scoring.
   *
   * @public
   */
  version?: string | undefined;
}

/**
 * @public
 */
export interface DeletePremiumRepositoryRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the premium repository to delete. If you do
   * not specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access through
   * a repository policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the premium repository to delete.
   *
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface DeletePremiumRepositoryResponse {
  /**
   * The premium repository that was deleted. Only the `registryId`, `repositoryName`, `repositoryArn`, `repositoryUri`, and `createdAt`
   * fields are returned.
   *
   * @public
   */
  premiumRepository?: PremiumRepository | undefined;
}

/**
 * @public
 */
export interface DeletePremiumRepositoryPolicyRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the premium repository policy to delete. If
   * you do not specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access
   * through a repository policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the premium repository that's associated with the repository policy to delete.
   *
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface DeletePremiumRepositoryPolicyResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The premium repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The JSON repository policy that was deleted from the premium repository.
   *
   * @public
   */
  policyText?: string | undefined;
}

/**
 * @public
 */
export interface DeleteRepositoryRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the repository to delete. If you do not
   * specify a registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository to delete.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The force option can be used to delete a repository that contains images. If the force option is not used, the repository must be empty
   * prior to deletion.
   *
   * @public
   */
  force?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteRepositoryResponse {
  /**
   * The repository that was deleted.
   *
   * @public
   */
  repository?: Repository | undefined;
}

/**
 * @public
 */
export interface DeleteRepositoryPolicyRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the repository policy to delete. If you do
   * not specify a registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository that's associated with the repository policy to delete.
   *
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface DeleteRepositoryPolicyResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The JSON repository policy that was deleted from the repository.
   *
   * @public
   */
  policyText?: string | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledImagesRequest {
  /**
   * The name of the premium repository that contains the images to describe.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The registry alias of the publisher that owns the premium repository. The alias is the first part of the premium repository URI.
   *
   * @public
   */
  registryAlias: string | undefined;

  /**
   * The list of image IDs for the requested premium repository. If you specify images with `imageIds`, you can't use `maxResults` or
   * `nextToken`.
   *
   * @public
   */
  imageIds?: ImageIdentifier[] | undefined;

  /**
   * The `nextToken` value that's returned from a previous paginated `DescribeEntitledImages` request where you used `maxResults` and the
   * results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the `nextToken`
   * value. If there are no more results to return, this value is `null`.
   *
   * > **Note:** This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for
   * > other programmatic purposes.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of results that `DescribeEntitledImages` returns in paginated output. When you use this parameter,
   * `DescribeEntitledImages` returns only `maxResults` results in a single page along with a `nextToken` response element. To see the
   * remaining results, send another `DescribeEntitledImages` request with the returned `nextToken` value. You can specify a value between 1
   * and 1000. If you don't use this parameter, `DescribeEntitledImages` returns up to 100 results and a `nextToken` value, if applicable.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * An object that describes an image in a premium repository that you're entitled to. It's returned by a `DescribeEntitledImages`
 * operation.
 *
 * @public
 */
export interface EntitledImageDetail {
  /**
   * The name of the premium repository where this image belongs.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The `sha256` digest of the image manifest.
   *
   * @public
   */
  imageDigest?: string | undefined;

  /**
   * The list of tags that's associated with this image.
   *
   * @public
   */
  imageTags?: string[] | undefined;

  /**
   * The size, in bytes, of the image in the repository. If the image is a manifest list, this is the max size of all manifests in the list.
   *
   * @public
   */
  imageSizeInBytes?: number | undefined;

  /**
   * The date and time that the image was pushed to the repository.
   *
   * @public
   */
  imagePushedAt?: Date | undefined;

  /**
   * The media type of the image manifest.
   *
   * @public
   */
  imageManifestMediaType?: string | undefined;

  /**
   * The artifact media type of the image.
   *
   * @public
   */
  artifactMediaType?: string | undefined;

  /**
   * The status of the image. Valid values:
   *
   * - `ACTIVE`: The image isn't scheduled for deletion.
   * - `DEPRECATED`: The image is scheduled for deletion. Entitled buyers can still pull it until it's deleted.
   *
   * @public
   */
  imageStatus?: ImageStatus | undefined;

  /**
   * The date and time that the deprecated image is scheduled for deletion. This is the time of the `SetImageStatus` request plus the
   * deprecation period. Amazon ECR deletes the image within 24 hours after this time. Amazon ECR returns this value only when the image
   * status is `DEPRECATED`.
   *
   * @public
   */
  scheduledDeletionAt?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledImagesResponse {
  /**
   * The name of the premium repository that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The registry alias that's associated with the request.
   *
   * @public
   */
  registryAlias?: string | undefined;

  /**
   * A list of `EntitledImageDetail` objects that contain data about the images.
   *
   * @public
   */
  imageDetails: EntitledImageDetail[] | undefined;

  /**
   * The `nextToken` value to include in a future `DescribeEntitledImages` request. When the results of a `DescribeEntitledImages` request
   * exceed `maxResults`, you can use this value to retrieve the next page of results. If there are no more results to return, this value is
   * `null`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledImageTagsRequest {
  /**
   * The name of the premium repository that contains the image tags to describe.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The registry alias of the publisher that owns the premium repository. The alias is the first part of the premium repository URI.
   *
   * @public
   */
  registryAlias: string | undefined;

  /**
   * The `nextToken` value that's returned from a previous paginated `DescribeEntitledImageTags` request where you used `maxResults` and the
   * results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the `nextToken`
   * value. If there are no more results to return, this value is `null`.
   *
   * > **Note:** This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for
   * > other programmatic purposes.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of results that `DescribeEntitledImageTags` returns in paginated output. When you use this parameter,
   * `DescribeEntitledImageTags` returns only `maxResults` results in a single page along with a `nextToken` response element. To see the
   * remaining results, send another `DescribeEntitledImageTags` request with the returned `nextToken` value. You can specify a value
   * between 1 and 1000. If you don't use this parameter, `DescribeEntitledImageTags` returns up to 100 results and a `nextToken` value, if
   * applicable.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * An object that describes the image tag details that are returned by a `DescribeImageTags` action.
 *
 * @public
 */
export interface ReferencedImageDetail {
  /**
   * The `sha256` digest of the image manifest.
   *
   * @public
   */
  imageDigest?: string | undefined;

  /**
   * The size, in bytes, of the image in the repository.
   *
   * If the image is a manifest list, this is the max size of all manifests in the list.
   *
   * > **Note:** Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry.
   * > The output of the `docker images` command shows the uncompressed image size, so it might return a larger image size than the image
   * > sizes that are returned by `DescribeImages`.
   *
   * @public
   */
  imageSizeInBytes?: number | undefined;

  /**
   * The date and time, expressed in standard JavaScript date format, which the current image tag was pushed to the repository at.
   *
   * @public
   */
  imagePushedAt?: Date | undefined;

  /**
   * The media type of the image manifest.
   *
   * @public
   */
  imageManifestMediaType?: string | undefined;

  /**
   * The artifact media type of the image.
   *
   * @public
   */
  artifactMediaType?: string | undefined;

  /**
   * The status of the image. Valid values:
   *
   * - `ACTIVE`: The image isn't scheduled for deletion.
   * - `DEPRECATED`: The image is scheduled for deletion. Entitled buyers can still pull it until it's deleted.
   *
   * @public
   */
  imageStatus?: ImageStatus | undefined;

  /**
   * The date and time that the deprecated image is scheduled for deletion. This is the time of the `SetImageStatus` request plus the
   * deprecation period. Amazon ECR deletes the image within 24 hours after this time. Amazon ECR returns this value only when the image
   * status is `DEPRECATED`.
   *
   * @public
   */
  scheduledDeletionAt?: Date | undefined;
}

/**
 * An object that represents the image tag details for an image in a premium repository that you're entitled to.
 *
 * @public
 */
export interface EntitledImageTagDetail {
  /**
   * The tag that's associated with the image.
   *
   * @public
   */
  imageTag?: string | undefined;

  /**
   * The time stamp that indicates when the image tag was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * An object that describes the details of the image.
   *
   * @public
   */
  imageDetail?: ReferencedImageDetail | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledImageTagsResponse {
  /**
   * The name of the premium repository that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The registry alias that's associated with the request.
   *
   * @public
   */
  registryAlias?: string | undefined;

  /**
   * The image tag details for the images in the premium repository.
   *
   * @public
   */
  imageTagDetails: EntitledImageTagDetail[] | undefined;

  /**
   * The `nextToken` value to include in a future `DescribeEntitledImageTags` request. When the results of a `DescribeEntitledImageTags`
   * request exceed `maxResults`, you can use this value to retrieve the next page of results. If there are no more results to return, this
   * value is `null`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledRepositoriesRequest {
  /**
   * The `nextToken` value that's returned from a previous paginated `DescribeEntitledRepositories` request. Pagination continues from the
   * end of the previous results. A `nextToken` is valid only for the account that received it. If the request fails with
   * `InvalidParameterException` because the token no longer matches, start again without a `nextToken`.
   *
   * > **Note:** This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for
   * > other programmatic purposes.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of results that `DescribeEntitledRepositories` returns in paginated output. You can specify a value between 1
   * and 1000. If you don't use this parameter, `DescribeEntitledRepositories` returns up to 100 results. A page can contain fewer than
   * `maxResults` results, or none, and still return a `nextToken`. Keep sending requests until `nextToken` is `null`.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * An object that describes a premium repository that you're entitled to through an Amazon Web Services Marketplace purchase.
 *
 * @public
 */
export interface EntitledRepository {
  /**
   * The registry alias of the publisher that owns the premium repository.
   *
   * @public
   */
  registryAlias?: string | undefined;

  /**
   * The name of the premium repository.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The ARN of the premium repository. This ARN doesn't contain an account ID. It has the format
   * `arn:aws:ecr-public:::entitled-repository/registry-alias/repository-name`.
   *
   * @public
   */
  repositoryArn?: string | undefined;

  /**
   * The URI of the premium repository. Use this URI to pull images from the repository.
   *
   * @public
   */
  repositoryUri?: string | undefined;

  /**
   * The state of the premium repository. Valid values:
   *
   * - `AVAILABLE`: The repository is shown in the Amazon ECR Public Gallery, and you can pull from it.
   * - `HIDDEN`: The repository isn't shown in the Amazon ECR Public Gallery, but because you have an active entitlement, you can still pull
   *   from it.
   *
   * @public
   */
  state?: RepositoryState | undefined;

  /**
   * The ID of the Amazon Web Services Marketplace product that gives you access to the premium repository.
   *
   * @public
   */
  entitledViaProductId?: string | undefined;

  /**
   * The display name of the publisher's registry. This value can be empty.
   *
   * @public
   */
  registryDisplayName?: string | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledRepositoriesResponse {
  /**
   * A list of premium repositories that you're entitled to. Each entry is a repository and product pair. A repository that you can access
   * through more than one product appears once for each product, and the same pair can appear on more than one page. Group entries by
   * `repositoryArn`.
   *
   * @public
   */
  repositories: EntitledRepository[] | undefined;

  /**
   * The `nextToken` value to include in a future `DescribeEntitledRepositories` request. When the results of a
   * `DescribeEntitledRepositories` request exceed `maxResults`, you can use this value to retrieve the next page of results. If there are
   * no more results to return, this value is `null`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeImagesRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described.
   * If you do not specify a registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The repository that contains the images to describe.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the repository. If you don't specify a type, Amazon ECR uses `FREE`. Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The list of image IDs for the requested repository.
   *
   * @public
   */
  imageIds?: ImageIdentifier[] | undefined;

  /**
   * The `nextToken` value that's returned from a previous paginated `DescribeImages` request where `maxResults` was used and the results
   * exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the `nextToken` value. If
   * there are no more results to return, this value is `null`. If you specify images with `imageIds`, you can't use this option.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of repository results that's returned by `DescribeImages` in paginated output. When this parameter is used,
   * `DescribeImages` only returns `maxResults` results in a single page along with a `nextToken` response element. You can see the
   * remaining results of the initial request by sending another `DescribeImages` request with the returned `nextToken` value. This value
   * can be between 1 and 1000. If this parameter isn't used, then `DescribeImages` returns up to 100 results and a `nextToken` value, if
   * applicable. If you specify images with `imageIds`, you can't use this option.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * An object that describes an image that's returned by a `DescribeImages` operation.
 *
 * @public
 */
export interface ImageDetail {
  /**
   * The Amazon Web Services account ID that's associated with the public registry where this image belongs.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository where this image belongs.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The type of the repository.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The `sha256` digest of the image manifest.
   *
   * @public
   */
  imageDigest?: string | undefined;

  /**
   * The list of tags that's associated with this image.
   *
   * @public
   */
  imageTags?: string[] | undefined;

  /**
   * The size, in bytes, of the image in the repository.
   *
   * If the image is a manifest list, this is the max size of all manifests in the list.
   *
   * > **Note:** Beginning with Docker version 1.9, the Docker client compresses image layers before pushing them to a V2 Docker registry.
   * > The output of the `docker images` command shows the uncompressed image size, so it might return a larger image size than the image
   * > sizes that are returned by `DescribeImages`.
   *
   * @public
   */
  imageSizeInBytes?: number | undefined;

  /**
   * The date and time, expressed in standard JavaScript date format, that the current image was pushed to the repository at.
   *
   * @public
   */
  imagePushedAt?: Date | undefined;

  /**
   * The media type of the image manifest.
   *
   * @public
   */
  imageManifestMediaType?: string | undefined;

  /**
   * The artifact media type of the image.
   *
   * @public
   */
  artifactMediaType?: string | undefined;

  /**
   * The digest of the manifest that this image refers to as its subject.
   *
   * @public
   */
  subjectManifestDigest?: string | undefined;

  /**
   * The status of the image. Valid values:
   *
   * - `ACTIVE`: The image isn't scheduled for deletion.
   * - `DEPRECATED`: The image is scheduled for deletion. Entitled buyers can still pull it until it's deleted.
   *
   * @public
   */
  imageStatus?: ImageStatus | undefined;

  /**
   * The date and time that the deprecated image is scheduled for deletion. This is the time of the `SetImageStatus` request plus the
   * deprecation period. Amazon ECR deletes the image within 24 hours after this time. Amazon ECR returns this value only when the image
   * status is `DEPRECATED`.
   *
   * @public
   */
  scheduledDeletionAt?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeImagesResponse {
  /**
   * A list of `ImageDetail` objects that contain data about the image.
   *
   * @public
   */
  imageDetails?: ImageDetail[] | undefined;

  /**
   * The `nextToken` value to include in a future `DescribeImages` request. When the results of a `DescribeImages` request exceed
   * `maxResults`, you can use this value to retrieve the next page of results. If there are no more results to return, this value is
   * `null`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeImageScanFindingsRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the repository where the image is. If you
   * do not specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access
   * through a repository policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The repository that contains the image to describe scan findings for.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the repository. Currently, image scanning is supported only for premium repositories, so you must specify `PREMIUM`. If you
   * don't specify a type, Amazon ECR uses `FREE`, and the request fails with `ValidationException`.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The image ID of the image to describe scan findings for.
   *
   * @public
   */
  imageId: ImageIdentifier | undefined;

  /**
   * The `nextToken` value that's returned from a previous paginated `DescribeImageScanFindings` request where you used `maxResults` and the
   * results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the `nextToken`
   * value. If there are no more results to return, this value is `null`.
   *
   * > **Note:** This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for
   * > other programmatic purposes.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of results that `DescribeImageScanFindings` returns in paginated output. When you use this parameter,
   * `DescribeImageScanFindings` returns only `maxResults` results in a single page along with a `nextToken` response element. To see the
   * remaining results, send another `DescribeImageScanFindings` request with the returned `nextToken` value. You can specify a value
   * between 1 and 100. If you don't use this parameter, `DescribeImageScanFindings` returns up to 100 results and a `nextToken` value, if
   * applicable.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Contains information about a vulnerable package in the image, including its name, version, architecture, and source layer, and the
 * version that fixes the vulnerability.
 *
 * @public
 */
export interface VulnerablePackage {
  /**
   * The architecture of the vulnerable package.
   *
   * @public
   */
  arch?: string | undefined;

  /**
   * The epoch of the vulnerable package.
   *
   * @public
   */
  epoch?: number | undefined;

  /**
   * The file path of the vulnerable package.
   *
   * @public
   */
  filePath?: string | undefined;

  /**
   * The name of the vulnerable package.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The package manager of the vulnerable package.
   *
   * @public
   */
  packageManager?: string | undefined;

  /**
   * The release of the vulnerable package.
   *
   * @public
   */
  release?: string | undefined;

  /**
   * The source layer hash of the vulnerable package.
   *
   * @public
   */
  sourceLayerHash?: string | undefined;

  /**
   * The version of the vulnerable package.
   *
   * @public
   */
  version?: string | undefined;

  /**
   * The version of the package that contains the vulnerability fix.
   *
   * @public
   */
  fixedInVersion?: string | undefined;
}

/**
 * Contains the details of a package vulnerability, including its ID, CVSS scores, vendor severity, and the packages it affects.
 *
 * @public
 */
export interface PackageVulnerabilityDetails {
  /**
   * An object that contains details about the CVSS score of a finding.
   *
   * @public
   */
  cvss?: CvssScore[] | undefined;

  /**
   * One or more URLs that contain details about this vulnerability type.
   *
   * @public
   */
  referenceUrls?: string[] | undefined;

  /**
   * One or more vulnerabilities related to the one identified in this finding.
   *
   * @public
   */
  relatedVulnerabilities?: string[] | undefined;

  /**
   * The source of the vulnerability information.
   *
   * @public
   */
  source?: string | undefined;

  /**
   * A URL to the source of the vulnerability information.
   *
   * @public
   */
  sourceUrl?: string | undefined;

  /**
   * The date and time that this vulnerability was first added to the vendor's database.
   *
   * @public
   */
  vendorCreatedAt?: Date | undefined;

  /**
   * The severity the vendor has given to this vulnerability type.
   *
   * @public
   */
  vendorSeverity?: string | undefined;

  /**
   * The date and time the vendor last updated this vulnerability in their database.
   *
   * @public
   */
  vendorUpdatedAt?: Date | undefined;

  /**
   * The ID given to this vulnerability.
   *
   * @public
   */
  vulnerabilityId?: string | undefined;

  /**
   * The packages impacted by this vulnerability.
   *
   * @public
   */
  vulnerablePackages?: VulnerablePackage[] | undefined;
}

/**
 * Contains the recommended action to remediate a finding and a URL with more information about it.
 *
 * @public
 */
export interface Recommendation {
  /**
   * The URL address to the CVE remediation recommendations.
   *
   * @public
   */
  url?: string | undefined;

  /**
   * The recommended course of action to remediate the finding.
   *
   * @public
   */
  text?: string | undefined;
}

/**
 * Contains details about how to remediate a finding, including the recommended action and a URL with more information.
 *
 * @public
 */
export interface Remediation {
  /**
   * An object that contains information about the recommended course of action to remediate the finding.
   *
   * @public
   */
  recommendation?: Recommendation | undefined;
}

/**
 * Contains details about the resource involved in a finding. For an image scan finding, this is the container image.
 *
 * @public
 */
export interface ResourceDetails {
  /**
   * An object that contains details about the container image involved in the finding.
   *
   * @public
   */
  containerImage?: ContainerImageDetails | undefined;
}

/**
 * Contains the type of the resource involved in a finding and details about it, such as the container image.
 *
 * @public
 */
export interface Resource {
  /**
   * An object that contains details about the resource involved in a finding.
   *
   * @public
   */
  details?: ResourceDetails | undefined;

  /**
   * The type of resource.
   *
   * @public
   */
  type?: string | undefined;
}

/**
 * Contains the CVSS score details, including the scoring vector, version, and any adjustments, that Amazon Inspector used to score a
 * finding.
 *
 * @public
 */
export interface ScoreDetails {
  /**
   * An object that contains details about the CVSS score given to a finding.
   *
   * @public
   */
  cvss?: CvssScoreDetails | undefined;
}

/**
 * Contains the details of one vulnerability found in an image, including its severity, score, affected packages, and remediation.
 *
 * @public
 */
export interface ImageScanFinding {
  /**
   * The Amazon Web Services account ID that's associated with the image.
   *
   * @public
   */
  awsAccountId?: string | undefined;

  /**
   * The ID of the finding.
   *
   * @public
   */
  findingId?: string | undefined;

  /**
   * The description of the finding.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The date and time that the finding was first observed.
   *
   * @public
   */
  firstObservedAt?: Date | undefined;

  /**
   * The date and time that the finding was last observed.
   *
   * @public
   */
  lastObservedAt?: Date | undefined;

  /**
   * An object that contains the details of a package vulnerability finding.
   *
   * @public
   */
  packageVulnerabilityDetails?: PackageVulnerabilityDetails | undefined;

  /**
   * An object that contains the details about how to remediate a finding.
   *
   * @public
   */
  remediation?: Remediation | undefined;

  /**
   * Contains information about the resources involved in a finding.
   *
   * @public
   */
  resources?: Resource[] | undefined;

  /**
   * The Amazon Inspector score that's assigned to the finding.
   *
   * @public
   */
  score?: number | undefined;

  /**
   * An object that contains the details of the Amazon Inspector score.
   *
   * @public
   */
  scoreDetails?: ScoreDetails | undefined;

  /**
   * The severity of the finding.
   *
   * @public
   */
  severity?: string | undefined;

  /**
   * The status of the finding.
   *
   * @public
   */
  status?: string | undefined;

  /**
   * The title of the finding.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The type of the finding.
   *
   * @public
   */
  type?: string | undefined;

  /**
   * The date and time the finding was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Details on whether a fix is available through a version update. This value can be `YES`, `NO`, or `PARTIAL`. A `PARTIAL` fix means that
   * some, but not all, of the packages identified in the finding have fixes available through updated versions.
   *
   * @public
   */
  fixAvailable?: string | undefined;

  /**
   * If a finding discovered in your environment has an exploit available. This value can be `YES` or `NO`.
   *
   * @public
   */
  exploitAvailable?: string | undefined;
}

/**
 * Contains the results of an image scan, including the findings, the counts of findings by severity, and when the scan completed.
 *
 * @public
 */
export interface ImageScanFindings {
  /**
   * The time when the last image scan was completed.
   *
   * @public
   */
  imageScanCompletedAt?: Date | undefined;

  /**
   * The time when the vulnerability data was last scanned.
   *
   * @public
   */
  vulnerabilitySourceUpdatedAt?: Date | undefined;

  /**
   * The image vulnerability counts, sorted by severity.
   *
   * @public
   */
  findingSeverityCounts?: Partial<Record<FindingSeverity, number>> | undefined;

  /**
   * The findings from the image scan.
   *
   * @public
   */
  findings?: ImageScanFinding[] | undefined;
}

/**
 * Contains the current status of an image scan and a description of that status.
 *
 * @public
 */
export interface ImageScanStatus {
  /**
   * The current state of the image scan. Valid values:
   *
   * - `ACTIVE`: The scan is complete and the findings are available. Amazon ECR keeps the findings up to date as new vulnerabilities are
   *   published.
   * - `PENDING`: The scan is in progress, and the findings aren't available yet.
   * - `COMPLETE`: The scan completed successfully.
   * - `FAILED`: The scan failed.
   * - `UNSUPPORTED_IMAGE`: The image can't be scanned because its media type, operating system, or package manager isn't supported.
   * - `FINDINGS_UNAVAILABLE`: The findings aren't available for the image.
   * - `SCAN_ELIGIBILITY_EXPIRED`: The image is no longer eligible for scanning, so its findings aren't updated.
   *
   * @public
   */
  status?: ScanStatus | undefined;

  /**
   * The description of the image scan status.
   *
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface DescribeImageScanFindingsResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The image ID that's associated with the request.
   *
   * @public
   */
  imageId?: ImageIdentifier | undefined;

  /**
   * The current state of the scan.
   *
   * @public
   */
  imageScanStatus: ImageScanStatus | undefined;

  /**
   * The information about the last completed image scan.
   *
   * @public
   */
  imageScanFindings?: ImageScanFindings | undefined;

  /**
   * The `nextToken` value to include in a future `DescribeImageScanFindings` request. When the results of a `DescribeImageScanFindings`
   * request exceed `maxResults`, you can use this value to retrieve the next page of results. If there are no more results to return, this
   * value is `null`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeImageTagsRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the repository where images are described.
   * If you do not specify a registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository that contains the image tag details to describe.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the repository. If you don't specify a type, Amazon ECR uses `FREE`. Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The `nextToken` value that's returned from a previous paginated `DescribeImageTags` request where `maxResults` was used and the results
   * exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the `nextToken` value. If
   * there are no more results to return, this value is `null`. If you specify images with `imageIds`, you can't use this option.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of repository results that's returned by `DescribeImageTags` in paginated output. When this parameter is used,
   * `DescribeImageTags` only returns `maxResults` results in a single page along with a `nextToken` response element. You can see the
   * remaining results of the initial request by sending another `DescribeImageTags` request with the returned `nextToken` value. This value
   * can be between 1 and 1000. If this parameter isn't used, then `DescribeImageTags` returns up to 100 results and a `nextToken` value, if
   * applicable. If you specify images with `imageIds`, you can't use this option.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * An object that represents the image tag details for an image.
 *
 * @public
 */
export interface ImageTagDetail {
  /**
   * The tag that's associated with the image.
   *
   * @public
   */
  imageTag?: string | undefined;

  /**
   * The time stamp that indicates when the image tag was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * An object that describes the details of an image.
   *
   * @public
   */
  imageDetail?: ReferencedImageDetail | undefined;
}

/**
 * @public
 */
export interface DescribeImageTagsResponse {
  /**
   * The image tag details for the images in the requested repository.
   *
   * @public
   */
  imageTagDetails?: ImageTagDetail[] | undefined;

  /**
   * The `nextToken` value to include in a future `DescribeImageTags` request. When the results of a `DescribeImageTags` request exceed
   * `maxResults`, you can use this value to retrieve the next page of results. If there are no more results to return, this value is
   * `null`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribePremiumRepositoriesRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the premium repositories to describe. If
   * you do not specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access
   * through a repository policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The names of the premium repositories to describe. If this parameter isn't specified, all premium repositories in the registry are
   * described. If you specify repository names, you can't use `maxResults` or `nextToken`.
   *
   * @public
   */
  repositoryNames?: string[] | undefined;

  /**
   * The maximum number of results that `DescribePremiumRepositories` returns in paginated output. When you use this parameter,
   * `DescribePremiumRepositories` returns only `maxResults` results in a single page along with a `nextToken` response element. To see the
   * remaining results, send another `DescribePremiumRepositories` request with the returned `nextToken` value. You can specify a value
   * between 1 and 1000. If you don't use this parameter, `DescribePremiumRepositories` returns up to 100 results and a `nextToken` value,
   * if applicable.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The `nextToken` value that's returned from a previous paginated `DescribePremiumRepositories` request where you used `maxResults` and
   * the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the
   * `nextToken` value. If there are no more results to return, this value is `null`.
   *
   * > **Note:** This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for
   * > other programmatic purposes.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribePremiumRepositoriesResponse {
  /**
   * A list of premium repository objects that describe the premium repositories.
   *
   * @public
   */
  repositories: PremiumRepository[] | undefined;

  /**
   * The `nextToken` value to include in a future `DescribePremiumRepositories` request. When the results of a `DescribePremiumRepositories`
   * request exceed `maxResults`, you can use this value to retrieve the next page of results. If there are no more results to return, this
   * value is `null`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeRegistriesRequest {
  /**
   * The `nextToken` value that's returned from a previous paginated `DescribeRegistries` request where `maxResults` was used and the
   * results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the `nextToken`
   * value. If there are no more results to return, this value is `null`.
   *
   * > **Note:** This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for
   * > other programmatic purposes.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of repository results that's returned by `DescribeRegistries` in paginated output. When this parameter is used,
   * `DescribeRegistries` only returns `maxResults` results in a single page along with a `nextToken` response element. The remaining
   * results of the initial request can be seen by sending another `DescribeRegistries` request with the returned `nextToken` value. This
   * value can be between 1 and 1000. If this parameter isn't used, then `DescribeRegistries` returns up to 100 results and a `nextToken`
   * value, if applicable.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * An object representing the aliases for a public registry. A public registry is given an alias when it's created. However, a custom
 * alias can be set using the Amazon ECR console. For more information, see [Public
 * registries](https://docs.aws.amazon.com/AmazonECR/latest/public/public-registries.html) in the *Amazon Elastic Container Registry
 * Public User Guide*.
 *
 * @public
 */
export interface RegistryAlias {
  /**
   * The name of the registry alias.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The status of the registry alias.
   *
   * @public
   */
  status: RegistryAliasStatus | undefined;

  /**
   * Indicates whether the registry alias is the primary alias for the registry. If true, the alias is the primary registry alias and is
   * displayed in both the repository URL and the image URI used in the `docker pull` commands on the Amazon ECR Public Gallery.
   *
   * > **Note:** A registry alias that isn't the primary registry alias can be used in the repository URI in a `docker pull` command.
   *
   * @public
   */
  primaryRegistryAlias: boolean | undefined;

  /**
   * Indicates whether the registry alias is the default alias for the registry. When the first public repository is created, your public
   * registry is assigned a default registry alias.
   *
   * @public
   */
  defaultRegistryAlias: boolean | undefined;
}

/**
 * The details of a public registry.
 *
 * @public
 */
export interface Registry {
  /**
   * The Amazon Web Services account ID that's associated with the registry. If you do not specify a registry, the default public registry
   * is assumed.
   *
   * @public
   */
  registryId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the public registry.
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * The URI of a public registry. The URI contains a universal prefix and the registry alias.
   *
   * @public
   */
  registryUri: string | undefined;

  /**
   * Indicates whether the account is a verified Amazon Web Services Marketplace vendor. If an account is verified, each public repository
   * receives a verified account badge on the Amazon ECR Public Gallery.
   *
   * @public
   */
  verified: boolean | undefined;

  /**
   * An array of objects that represents the aliases for a public registry.
   *
   * @public
   */
  aliases: RegistryAlias[] | undefined;

  /**
   * Indicates whether the registry is enabled for premium repositories.
   *
   * @public
   */
  premiumStatus?: RegistryPremiumStatus | undefined;

  /**
   * The URI of the endpoint for the premium repositories in the registry.
   *
   * @public
   */
  premiumRegistryUri?: string | undefined;
}

/**
 * @public
 */
export interface DescribeRegistriesResponse {
  /**
   * An object that contains the details for a public registry.
   *
   * @public
   */
  registries: Registry[] | undefined;

  /**
   * The `nextToken` value to include in a future `DescribeRepositories` request. If the results of a `DescribeRepositories` request exceed
   * `maxResults`, you can use this value to retrieve the next page of results. If there are no more results, this value is `null`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeRepositoriesRequest {
  /**
   * The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not
   * specify a registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * A list of repositories to describe. If this parameter is omitted, then all repositories in a registry are described.
   *
   * @public
   */
  repositoryNames?: string[] | undefined;

  /**
   * The `nextToken` value that's returned from a previous paginated `DescribeRepositories` request where `maxResults` was used and the
   * results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the `nextToken`
   * value. If there are no more results to return, this value is `null`. If you specify repositories with `repositoryNames`, you can't use
   * this option.
   *
   * > **Note:** This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for
   * > other programmatic purposes.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of repository results that's returned by `DescribeRepositories` in paginated output. When this parameter is used,
   * `DescribeRepositories` only returns `maxResults` results in a single page along with a `nextToken` response element. You can see the
   * remaining results of the initial request by sending another `DescribeRepositories` request with the returned `nextToken` value. This
   * value can be between 1 and 1000. If this parameter isn't used, then `DescribeRepositories` returns up to 100 results and a `nextToken`
   * value, if applicable. If you specify repositories with `repositoryNames`, you can't use this option.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface DescribeRepositoriesResponse {
  /**
   * A list of repository objects corresponding to valid repositories.
   *
   * @public
   */
  repositories?: Repository[] | undefined;

  /**
   * The `nextToken` value to include in a future `DescribeRepositories` request. When the results of a `DescribeRepositories` request
   * exceed `maxResults`, this value can be used to retrieve the next page of results. If there are no more results to return, this value is
   * `null`.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateRepositoriesRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the repositories to disassociate. If you do
   * not specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access through
   * a repository policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the source repository.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the source repository. Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  repositoryType: RepositoryType | undefined;

  /**
   * The name of the repository to disassociate from the source repository.
   *
   * @public
   */
  associatedRepositoryName: string | undefined;

  /**
   * The type of the repository to disassociate from the source repository. Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  associatedRepositoryType: RepositoryType | undefined;
}

/**
 * @public
 */
export interface DisassociateRepositoriesResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the source repository.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The type of the source repository.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The name of the repository that was disassociated from the source repository.
   *
   * @public
   */
  associatedRepositoryName?: string | undefined;

  /**
   * The type of the repository that was disassociated from the source repository.
   *
   * @public
   */
  associatedRepositoryType?: RepositoryType | undefined;
}

/**
 * @public
 */
export interface GetAuthorizationTokenRequest {}

/**
 * @public
 */
export interface GetAuthorizationTokenResponse {
  /**
   * An authorization token data object that corresponds to a public registry.
   *
   * @public
   */
  authorizationData?: AuthorizationData | undefined;
}

/**
 * @public
 */
export interface GetDownloadUrlForPublisherReportRequest {
  /**
   * The ID of the publisher report to download.
   *
   * @public
   */
  reportId: string | undefined;
}

/**
 * @public
 */
export interface GetDownloadUrlForPublisherReportResponse {
  /**
   * The ID of the publisher report.
   *
   * @public
   */
  reportId: string | undefined;

  /**
   * The URL that you can use to download the publisher report. The URL is valid for up to one hour and can expire sooner. If the download
   * fails, call `GetDownloadUrlForPublisherReport` again.
   *
   * @public
   */
  downloadUrl: string | undefined;
}

/**
 * @public
 */
export interface GetPremiumRepositoryCatalogDataRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the premium repository. If you do not
   * specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access through a
   * repository policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the premium repository to retrieve the catalog data for.
   *
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface GetPremiumRepositoryCatalogDataResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The premium repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The catalog data that's associated with the premium repository.
   *
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * @public
 */
export interface GetPremiumRepositoryPolicyRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the premium repository. If you do not
   * specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access through a
   * repository policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the premium repository with the policy to retrieve.
   *
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface GetPremiumRepositoryPolicyResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The premium repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The repository policy text that's associated with the premium repository. The policy text is in JSON format.
   *
   * @public
   */
  policyText?: string | undefined;
}

/**
 * @public
 */
export interface GetRegistryCatalogDataRequest {}

/**
 * The metadata for a public registry.
 *
 * @public
 */
export interface RegistryCatalogData {
  /**
   * The display name for a public registry. This appears on the Amazon ECR Public Gallery.
   *
   * > **Important:** Only accounts that have the verified account badge can have a registry display name.
   *
   * @public
   */
  displayName?: string | undefined;

  /**
   * The description of the public registry.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The URL of the logo for the public registry.
   *
   * @public
   */
  logoUrl?: string | undefined;
}

/**
 * @public
 */
export interface GetRegistryCatalogDataResponse {
  /**
   * The catalog metadata for the public registry.
   *
   * @public
   */
  registryCatalogData: RegistryCatalogData | undefined;
}

/**
 * @public
 */
export interface GetRepositoryCatalogDataRequest {
  /**
   * The Amazon Web Services account ID that's associated with the registry that contains the repositories to be described. If you do not
   * specify a registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository to retrieve the catalog metadata for.
   *
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface GetRepositoryCatalogDataResponse {
  /**
   * The catalog metadata for the repository.
   *
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * @public
 */
export interface GetRepositoryPolicyRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the repository. If you do not specify a
   * registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository with the policy to retrieve.
   *
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface GetRepositoryPolicyResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The repository policy text that's associated with the repository. The policy text will be in JSON format.
   *
   * @public
   */
  policyText?: string | undefined;
}

/**
 * An object that represents an Amazon ECR image.
 *
 * @public
 */
export interface Image {
  /**
   * The Amazon Web Services account ID that's associated with the registry containing the image.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository that's associated with the image.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The type of the repository.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * An object that contains the image tag and image digest associated with an image.
   *
   * @public
   */
  imageId?: ImageIdentifier | undefined;

  /**
   * The image manifest that's associated with the image.
   *
   * @public
   */
  imageManifest?: string | undefined;

  /**
   * The manifest media type of the image.
   *
   * @public
   */
  imageManifestMediaType?: string | undefined;

  /**
   * The digest of the manifest that this image refers to as its subject.
   *
   * @public
   */
  subjectManifestDigest?: string | undefined;
}

/**
 * @public
 */
export interface InitiateLayerUploadRequest {
  /**
   * The Amazon Web Services account ID, or registry alias, that's associated with the registry to which you intend to upload layers. If you
   * do not specify a registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository that you want to upload layers to.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the repository. If you don't specify a type, Amazon ECR uses `FREE`. Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;
}

/**
 * @public
 */
export interface InitiateLayerUploadResponse {
  /**
   * The upload ID for the layer upload. This parameter is passed to further `UploadLayerPart` and `CompleteLayerUpload` operations.
   *
   * @public
   */
  uploadId?: string | undefined;

  /**
   * The size, in bytes, that Amazon ECR expects future layer part uploads to be.
   *
   * @public
   */
  partSize?: number | undefined;
}

/**
 * @public
 */
export interface ListPublisherReportsRequest {
  /**
   * The type of report to list. If you don't specify a type, reports of all types are listed. Valid values:
   *
   * - `SUMMARY`: The number of pulls and version checks for each image.
   * - `TRENDS`: The same counts for each image, broken down by the country, cloud provider, client, domain and company of the puller.
   *
   * @public
   */
  reportType?: PublisherReportType | undefined;

  /**
   * The time period that each report covers. If you don't specify a granularity, reports of all granularities are listed. Valid values:
   *
   * - `WEEKLY`: Each report covers one week, from Monday to Sunday.
   * - `MONTHLY`: Each report covers one calendar month.
   *
   * @public
   */
  granularity?: PublisherReportGranularity | undefined;

  /**
   * The maximum number of results that `ListPublisherReports` returns in paginated output. When you use this parameter,
   * `ListPublisherReports` returns only `maxResults` results in a single page along with a `nextToken` response element. To see the
   * remaining results, send another `ListPublisherReports` request with the returned `nextToken` value. You can specify a value between 1
   * and 1000. If you don't use this parameter, `ListPublisherReports` returns up to 100 results and a `nextToken` value, if applicable. A
   * page can contain fewer than `maxResults` reports, so use `nextToken` to check for more.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The `nextToken` value that's returned from a previous paginated `ListPublisherReports` request. Pagination continues from the end of
   * the previous results. You must specify the same `reportType` and `granularity` values as the request that returned the token;
   * otherwise, the request fails with `InvalidParameterException`.
   *
   * > **Note:** This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for
   * > other programmatic purposes.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The first and last dates of the time period that a publisher report covers. Both dates are included in the period.
 *
 * @public
 */
export interface PublisherReportPeriod {
  /**
   * The first date of the period, in UTC, in the format `YYYY-MM-DD`. For example, `2026-10-01`.
   *
   * @public
   */
  startDate: string | undefined;

  /**
   * The last date of the period, in UTC, in the format `YYYY-MM-DD`. For example, `2026-10-31`.
   *
   * @public
   */
  endDate: string | undefined;
}

/**
 * An object that describes a publisher report for a public registry.
 *
 * @public
 */
export interface PublisherReport {
  /**
   * The ID of the report. Use this ID with `GetDownloadUrlForPublisherReport` to download the report.
   *
   * @public
   */
  reportId: string | undefined;

  /**
   * The type of the report. Valid values:
   *
   * - `SUMMARY`: The number of pulls and version checks for each image.
   * - `TRENDS`: The same counts for each image, broken down by the country, cloud provider, client, domain and company of the puller.
   *
   * @public
   */
  reportType: PublisherReportType | undefined;

  /**
   * The time period that the report covers. Valid values:
   *
   * - `WEEKLY`: Each report covers one week, from Monday to Sunday.
   * - `MONTHLY`: Each report covers one calendar month.
   *
   * @public
   */
  granularity: PublisherReportGranularity | undefined;

  /**
   * The first and last dates of the time period that the report covers.
   *
   * @public
   */
  period: PublisherReportPeriod | undefined;

  /**
   * The size of the compressed report file, in bytes.
   *
   * @public
   */
  sizeInBytes: number | undefined;

  /**
   * The date and time that the report was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface ListPublisherReportsResponse {
  /**
   * A list of publisher reports.
   *
   * @public
   */
  reports: PublisherReport[] | undefined;

  /**
   * The `nextToken` value to include in a future `ListPublisherReports` request. When the results of a `ListPublisherReports` request
   * exceed `maxResults`, you can use this value to retrieve the next page of results. If there are no more results to return, this value is
   * `null`.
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
   * The Amazon Resource Name (ARN) that identifies the resource to list the tags for. Currently, the supported resource is an Amazon ECR
   * Public repository.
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
   * The tags for the resource.
   *
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface PutImageRequest {
  /**
   * The Amazon Web Services account ID, or registry alias, that's associated with the public registry that contains the repository where
   * the image is put. If you do not specify a registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository where the image is put.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the repository. If you don't specify a type, Amazon ECR uses `FREE`. Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The image manifest that corresponds to the image to be uploaded.
   *
   * @public
   */
  imageManifest: string | undefined;

  /**
   * The media type of the image manifest. If you push an image manifest that doesn't contain the `mediaType` field, you must specify the
   * `imageManifestMediaType` in the request.
   *
   * @public
   */
  imageManifestMediaType?: string | undefined;

  /**
   * The tag to associate with the image. This parameter is optional.
   *
   * @public
   */
  imageTag?: string | undefined;

  /**
   * The image digest of the image manifest that corresponds to the image.
   *
   * @public
   */
  imageDigest?: string | undefined;
}

/**
 * @public
 */
export interface PutImageResponse {
  /**
   * Details of the image uploaded.
   *
   * @public
   */
  image?: Image | undefined;
}

/**
 * @public
 */
export interface PutPremiumRepositoryCatalogDataRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the premium repository. If you do not
   * specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access through a
   * repository policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the premium repository to create or update the catalog data for.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * An object that contains the catalog data to update for the premium repository. Fields that you leave out aren't changed. To remove the
   * logo, specify an empty `logoImageBlob`.
   *
   * @public
   */
  catalogData: RepositoryCatalogDataInput | undefined;
}

/**
 * @public
 */
export interface PutPremiumRepositoryCatalogDataResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The premium repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The full catalog data of the premium repository after the update.
   *
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * @public
 */
export interface PutPremiumRepositoryProductsRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the premium repository. If you do not
   * specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access through a
   * repository policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the premium repository to set the products for.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The full list of Amazon Web Services Marketplace product IDs for the premium repository. This list replaces the existing list. You can
   * specify from one to five product IDs. Your account must own each product, and each product must have an Amazon ECR Public Premium
   * delivery option. You can't specify the same product ID more than once.
   *
   * @public
   */
  marketplaceProducts: string[] | undefined;
}

/**
 * @public
 */
export interface PutPremiumRepositoryProductsResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The premium repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The list of Amazon Web Services Marketplace product IDs that's now set on the premium repository.
   *
   * @public
   */
  marketplaceProducts?: string[] | undefined;
}

/**
 * @public
 */
export interface PutRegistryCatalogDataRequest {
  /**
   * The display name for a public registry. The display name is shown as the repository author in the Amazon ECR Public Gallery.
   *
   * > **Note:** The registry display name is only publicly visible in the Amazon ECR Public Gallery for verified accounts.
   *
   * @public
   */
  displayName?: string | undefined;

  /**
   * A description of the public registry. This description is shown in the Amazon ECR Public Gallery.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The base64-encoded logo image for the public registry. This logo is shown in the Amazon ECR Public Gallery.
   *
   * @public
   */
  logoImageBlob?: Uint8Array | undefined;
}

/**
 * @public
 */
export interface PutRegistryCatalogDataResponse {
  /**
   * The catalog data for the public registry.
   *
   * @public
   */
  registryCatalogData: RegistryCatalogData | undefined;
}

/**
 * @public
 */
export interface PutRepositoryCatalogDataRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry the repository is in. If you do not specify a registry,
   * the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository to create or update the catalog data for.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * An object containing the catalog data for a repository. This data is publicly visible in the Amazon ECR Public Gallery.
   *
   * @public
   */
  catalogData: RepositoryCatalogDataInput | undefined;
}

/**
 * @public
 */
export interface PutRepositoryCatalogDataResponse {
  /**
   * The catalog data for the repository.
   *
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * @public
 */
export interface SetImageStatusRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the image. If you do not specify a
   * registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access through a repository
   * policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository that contains the image.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the repository. You can set the image status only in a `PREMIUM` repository.
   *
   * @public
   */
  repositoryType: RepositoryType | undefined;

  /**
   * The image ID of the image to set the status for. If you specify a tag, the tag is resolved to the digest of the image that it currently
   * points to, and the status is set on that image.
   *
   * @public
   */
  imageId: ImageIdentifier | undefined;

  /**
   * The status to set on the image. Valid values:
   *
   * - `ACTIVE`: Cancels a pending deletion. You can do this only before the scheduled deletion time.
   * - `DEPRECATED`: Schedules the image for deletion after the deprecation period.
   *
   * After the scheduled deletion time, you can't change the status of the image.
   *
   * If the image is part of a manifest list, Amazon ECR requires that a manifest list is deleted before the images that it references. To
   * deprecate an image that a manifest list references, deprecate the manifest list first, with a scheduled deletion time before the
   * image's. You can't set a manifest list to `ACTIVE` while it references deprecated images. Requests that break these rules fail with
   * `ValidationException`.
   *
   * @public
   */
  status: ImageStatus | undefined;

  /**
   * The number of days that Amazon ECR waits before it deletes the deprecated image. You can specify a value between 90 and 365. This
   * parameter is required when you set `status` to `DEPRECATED`. Don't specify it when you set `status` to `ACTIVE`.
   *
   * @public
   */
  deprecationPeriodDays?: number | undefined;
}

/**
 * @public
 */
export interface SetImageStatusResponse {
  /**
   * The repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The type of the repository.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The image ID of the image that the status was set on.
   *
   * @public
   */
  imageId?: ImageIdentifier | undefined;

  /**
   * The status of the image. Valid values:
   *
   * - `ACTIVE`: The image isn't scheduled for deletion.
   * - `DEPRECATED`: The image is scheduled for deletion. Entitled buyers can still pull it until it's deleted.
   *
   * @public
   */
  status?: ImageStatus | undefined;

  /**
   * The date and time that the deprecated image is scheduled for deletion. This is the time of the `SetImageStatus` request plus the
   * deprecation period. Amazon ECR deletes the image within 24 hours after this time. Amazon ECR returns this value only when the image
   * status is `DEPRECATED`.
   *
   * @public
   */
  scheduledDeletionAt?: Date | undefined;
}

/**
 * @public
 */
export interface SetPremiumRepositoryPolicyRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the premium repository. If you do not
   * specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access through a
   * repository policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the premium repository to receive the policy.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The JSON repository policy text to apply to the premium repository. For more information, see [Amazon ECR repository
   * policies](https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policies.html) in the *Amazon Elastic Container
   * Registry Public User Guide*.
   *
   * @public
   */
  policyText: string | undefined;

  /**
   * If the policy that you want to set on a premium repository policy would prevent you from setting another policy in the future, you must
   * force the `SetPremiumRepositoryPolicy` operation. This prevents accidental premium repository lockouts.
   *
   * @public
   */
  force?: boolean | undefined;
}

/**
 * @public
 */
export interface SetPremiumRepositoryPolicyResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The premium repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The JSON repository policy text that's applied to the premium repository.
   *
   * @public
   */
  policyText?: string | undefined;
}

/**
 * @public
 */
export interface SetRepositoryPolicyRequest {
  /**
   * The Amazon Web Services account ID that's associated with the registry that contains the repository. If you do not specify a registry,
   * the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository to receive the policy.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The JSON repository policy text to apply to the repository. For more information, see [Amazon ECR repository
   * policies](https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policies.html) in the *Amazon Elastic Container
   * Registry Public User Guide*.
   *
   * @public
   */
  policyText: string | undefined;

  /**
   * If the policy that you want to set on a repository policy would prevent you from setting another policy in the future, you must force
   * the `SetRepositoryPolicy` operation. This prevents accidental repository lockouts.
   *
   * @public
   */
  force?: boolean | undefined;
}

/**
 * @public
 */
export interface SetRepositoryPolicyResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The JSON repository policy text that's applied to the repository.
   *
   * @public
   */
  policyText?: string | undefined;
}

/**
 * @public
 */
export interface SetRepositoryStateRequest {
  /**
   * The Amazon Web Services account ID that's associated with the public registry that contains the repository. If you do not specify a
   * registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access through a repository
   * policy isn't supported for this operation.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository to set the state for.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the repository. Currently, you can set the state only for a `PREMIUM` repository. `FREE` isn't supported, and the request
   * fails with `InvalidParameterException`.
   *
   * @public
   */
  repositoryType: RepositoryType | undefined;

  /**
   * The state to set on the repository. Valid values:
   *
   * - `AVAILABLE`: Entitled buyers can pull from the repository, and it's listed in the Amazon ECR Public Gallery when at least one of its
   *   Amazon Web Services Marketplace products is public.
   * - `HIDDEN`: The repository isn't listed in the Amazon ECR Public Gallery. Buyers with an active entitlement can still pull from it.
   *
   * A repository can move from `DRAFT` to `AVAILABLE`, and between `AVAILABLE` and `HIDDEN`. It can't return to `DRAFT`. Other changes fail
   * with `InvalidParameterException`. If you specify the current state, the request succeeds and nothing changes.
   *
   * @public
   */
  state: RepositoryState | undefined;
}

/**
 * @public
 */
export interface SetRepositoryStateResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The type of the repository.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The state of the repository after the update. Valid values:
   *
   * - `AVAILABLE`: Entitled buyers can pull from the repository, and it's listed in the Amazon ECR Public Gallery when at least one of its
   *   Amazon Web Services Marketplace products is public.
   * - `HIDDEN`: The repository isn't listed in the Amazon ECR Public Gallery. Buyers with an active entitlement can still pull from it.
   *
   * @public
   */
  state?: RepositoryState | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource to add tags to. Currently, the supported resource is an Amazon ECR Public repository.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a maximum character length of 128 characters,
   * and tag values can have a maximum length of 256 characters.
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
export interface UntagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the resource to delete tags from. Currently, the supported resource is an Amazon ECR Public
   * repository.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The keys of the tags to be removed.
   *
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * @public
 */
export interface UploadLayerPartRequest {
  /**
   * The Amazon Web Services account ID, or registry alias, that's associated with the registry that you're uploading layer parts to. If you
   * do not specify a registry, the default public registry is assumed.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The name of the repository that you're uploading layer parts to.
   *
   * @public
   */
  repositoryName: string | undefined;

  /**
   * The type of the repository. If you don't specify a type, Amazon ECR uses `FREE`. Valid values:
   *
   * - `FREE`: A free repository.
   * - `PREMIUM`: A premium repository that holds paid content.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The upload ID from a previous `InitiateLayerUpload` operation to associate with the layer part upload.
   *
   * @public
   */
  uploadId: string | undefined;

  /**
   * The position of the first byte of the layer part witin the overall image layer.
   *
   * @public
   */
  partFirstByte: number | undefined;

  /**
   * The position of the last byte of the layer part within the overall image layer.
   *
   * @public
   */
  partLastByte: number | undefined;

  /**
   * The base64-encoded layer part payload.
   *
   * @public
   */
  layerPartBlob: Uint8Array | undefined;
}

/**
 * @public
 */
export interface UploadLayerPartResponse {
  /**
   * The registry ID that's associated with the request.
   *
   * @public
   */
  registryId?: string | undefined;

  /**
   * The repository name that's associated with the request.
   *
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * The type of the repository.
   *
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * The upload ID that's associated with the request.
   *
   * @public
   */
  uploadId?: string | undefined;

  /**
   * The integer value of the last byte that's received in the request.
   *
   * @public
   */
  lastByteReceived?: number | undefined;
}
