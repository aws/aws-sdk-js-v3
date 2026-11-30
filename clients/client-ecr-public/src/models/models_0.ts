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
 * <p>An object that identifies a repository that's associated with another repository.</p>
 * @public
 */
export interface AssociatedRepository {
  /**
   * <p>The name of the associated repository.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The type of the associated repository.</p>
   * @public
   */
  repositoryType?: RepositoryType | undefined;
}

/**
 * @public
 */
export interface AssociateRepositoriesRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          repositories to associate. If you do not specify a registry, the default public registry is assumed. You can specify only your own account
   *          ID. Cross-account access through a repository policy isn't supported for this
   *          operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the source repository.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the source repository. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  repositoryType: RepositoryType | undefined;

  /**
   * <p>The name of the repository to associate with the source repository.</p>
   * @public
   */
  associatedRepositoryName: string | undefined;

  /**
   * <p>The type of the repository to associate with the source repository. This must be
   *          different from the type of the source repository. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  associatedRepositoryType: RepositoryType | undefined;
}

/**
 * @public
 */
export interface AssociateRepositoriesResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the source repository.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The type of the source repository.</p>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The name of the repository that's associated with the source repository.</p>
   * @public
   */
  associatedRepositoryName?: string | undefined;

  /**
   * <p>The type of the repository that's associated with the source repository.</p>
   * @public
   */
  associatedRepositoryType?: RepositoryType | undefined;
}

/**
 * <p>An authorization token data object that corresponds to a public registry.</p>
 * @public
 */
export interface AuthorizationData {
  /**
   * <p>A base64-encoded string that contains authorization data for a public Amazon ECR registry.
   *          When the string is decoded, it's presented in the format <code>user:password</code> for
   *          public registry authentication using <code>docker login</code>.</p>
   * @public
   */
  authorizationToken?: string | undefined;

  /**
   * <p>The Unix time in seconds and milliseconds when the authorization token expires.
   *          Authorization tokens are valid for 12 hours.</p>
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface BatchCheckLayerAvailabilityRequest {
  /**
   * <p>The Amazon Web Services account ID, or registry alias, associated with the public registry that
   *          contains the image layers to check. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository that's associated with the image layers to check.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the repository. If you don't specify a type, Amazon ECR uses <code>FREE</code>.
   *          Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The digests of the image layers to check.</p>
   * @public
   */
  layerDigests: string[] | undefined;
}

/**
 * <p>An object that represents an Amazon ECR image layer failure.</p>
 * @public
 */
export interface LayerFailure {
  /**
   * <p>The layer digest that's associated with the failure.</p>
   * @public
   */
  layerDigest?: string | undefined;

  /**
   * <p>The failure code that's associated with the failure.</p>
   * @public
   */
  failureCode?: LayerFailureCode | undefined;

  /**
   * <p>The reason for the failure.</p>
   * @public
   */
  failureReason?: string | undefined;
}

/**
 * <p>An object that represents an Amazon ECR image layer.</p>
 * @public
 */
export interface Layer {
  /**
   * <p>The <code>sha256</code> digest of the image layer.</p>
   * @public
   */
  layerDigest?: string | undefined;

  /**
   * <p>The availability status of the image layer.</p>
   * @public
   */
  layerAvailability?: LayerAvailability | undefined;

  /**
   * <p>The size, in bytes, of the image layer.</p>
   * @public
   */
  layerSize?: number | undefined;

  /**
   * <p>The media type of the layer, such as
   *             <code>application/vnd.docker.image.rootfs.diff.tar.gzip</code> or
   *             <code>application/vnd.oci.image.layer.v1.tar+gzip</code>.</p>
   * @public
   */
  mediaType?: string | undefined;
}

/**
 * @public
 */
export interface BatchCheckLayerAvailabilityResponse {
  /**
   * <p>A list of image layer objects that correspond to the image layer references in the
   *          request.</p>
   * @public
   */
  layers?: Layer[] | undefined;

  /**
   * <p>Any failures associated with the call.</p>
   * @public
   */
  failures?: LayerFailure[] | undefined;
}

/**
 * <p>An object with identifying information for an Amazon ECR image.</p>
 * @public
 */
export interface ImageIdentifier {
  /**
   * <p>The <code>sha256</code> digest of the image manifest.</p>
   * @public
   */
  imageDigest?: string | undefined;

  /**
   * <p>The tag that's used for the image.</p>
   * @public
   */
  imageTag?: string | undefined;
}

/**
 * @public
 */
export interface BatchDeleteImageRequest {
  /**
   * <p>The Amazon Web Services account ID, or registry alias, that's associated with the registry that
   *          contains the image to delete. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The repository in a public registry that contains the image to delete.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the repository. If you don't specify a type, Amazon ECR uses <code>FREE</code>.
   *          Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>A list of image ID references that correspond to images to delete. The format of the
   *             <code>imageIds</code> reference is <code>imageTag=tag</code> or
   *             <code>imageDigest=digest</code>.</p>
   * @public
   */
  imageIds: ImageIdentifier[] | undefined;
}

/**
 * <p>An object that represents an Amazon ECR image failure.</p>
 * @public
 */
export interface ImageFailure {
  /**
   * <p>The image ID that's associated with the failure.</p>
   * @public
   */
  imageId?: ImageIdentifier | undefined;

  /**
   * <p>The code that's associated with the failure.</p>
   * @public
   */
  failureCode?: ImageFailureCode | undefined;

  /**
   * <p>The reason for the failure.</p>
   * @public
   */
  failureReason?: string | undefined;
}

/**
 * @public
 */
export interface BatchDeleteImageResponse {
  /**
   * <p>The image IDs of the deleted images.</p>
   * @public
   */
  imageIds?: ImageIdentifier[] | undefined;

  /**
   * <p>Any failures associated with the call.</p>
   * @public
   */
  failures?: ImageFailure[] | undefined;
}

/**
 * @public
 */
export interface CompleteLayerUploadRequest {
  /**
   * <p>The Amazon Web Services account ID, or registry alias, associated with the registry where layers are
   *          uploaded. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository in a public registry to associate with the image
   *          layer.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the repository. If you don't specify a type, Amazon ECR uses <code>FREE</code>.
   *          Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The upload ID from a previous <code>InitiateLayerUpload</code> operation to
   *          associate with the image layer.</p>
   * @public
   */
  uploadId: string | undefined;

  /**
   * <p>The <code>sha256</code> digest of the image layer.</p>
   * @public
   */
  layerDigests: string[] | undefined;
}

/**
 * @public
 */
export interface CompleteLayerUploadResponse {
  /**
   * <p>The public registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The type of the repository.</p>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The upload ID that's associated with the layer.</p>
   * @public
   */
  uploadId?: string | undefined;

  /**
   * <p>The <code>sha256</code> digest of the image layer.</p>
   * @public
   */
  layerDigest?: string | undefined;
}

/**
 * <p>An object that contains details about the container image involved in a finding.</p>
 * @public
 */
export interface ContainerImageDetails {
  /**
   * <p>The architecture of the image.</p>
   * @public
   */
  architecture?: string | undefined;

  /**
   * <p>The image author.</p>
   * @public
   */
  author?: string | undefined;

  /**
   * <p>The digest of the image.</p>
   * @public
   */
  imageHash?: string | undefined;

  /**
   * <p>The image tags that are associated with the image.</p>
   * @public
   */
  imageTags?: string[] | undefined;

  /**
   * <p>The platform of the image.</p>
   * @public
   */
  platform?: string | undefined;

  /**
   * <p>The date and time the image was pushed.</p>
   * @public
   */
  pushedAt?: Date | undefined;

  /**
   * <p>The registry that the image is in.</p>
   * @public
   */
  registry?: string | undefined;

  /**
   * <p>The name of the repository that the image is in.</p>
   * @public
   */
  repositoryName?: string | undefined;
}

/**
 * <p>An object that contains the catalog data for a repository. This data is publicly visible
 *          in the Amazon ECR Public Gallery.</p>
 * @public
 */
export interface RepositoryCatalogDataInput {
  /**
   * <p>A short description of the contents of the repository. This text appears in both the
   *          image details and also when searching for repositories on the Amazon ECR Public Gallery.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The system architecture that the images in the repository are compatible with. On the
   *          Amazon ECR Public Gallery, the following supported architectures appear as badges on the
   *          repository and are used as search filters.</p>
   *          <note>
   *             <p>If an unsupported tag is added to your repository catalog data, it's associated with
   *             the repository and can be retrieved using the API but isn't discoverable in the
   *             Amazon ECR Public Gallery.</p>
   *          </note>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ARM</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ARM 64</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>x86</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>x86-64</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  architectures?: string[] | undefined;

  /**
   * <p>The operating systems that the images in the repository are compatible with. On the
   *          Amazon ECR Public Gallery, the following supported operating systems appear as badges on the
   *          repository and are used as search filters.</p>
   *          <note>
   *             <p>If an unsupported tag is added to your repository catalog data, it's associated with
   *             the repository and can be retrieved using the API but isn't discoverable in the
   *             Amazon ECR Public Gallery.</p>
   *          </note>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Linux</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Windows</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  operatingSystems?: string[] | undefined;

  /**
   * <p>The base64-encoded repository logo payload.</p>
   *          <note>
   *             <p>The repository logo is only publicly visible in the Amazon ECR Public Gallery for verified
   *             accounts.</p>
   *          </note>
   * @public
   */
  logoImageBlob?: Uint8Array | undefined;

  /**
   * <p>A detailed description of the contents of the repository. It's publicly visible in the
   *          Amazon ECR Public Gallery. The text must be in markdown format.</p>
   * @public
   */
  aboutText?: string | undefined;

  /**
   * <p>Detailed information about how to use the contents of the repository. It's publicly
   *          visible in the Amazon ECR Public Gallery. The usage text provides context, support information,
   *          and additional usage details for users of the repository. The text must be in markdown
   *          format.</p>
   * @public
   */
  usageText?: string | undefined;

  /**
   * <p>The categories that the repository belongs to in the Amazon ECR Public Gallery. You can
   *          specify up to three categories, and each category can only be specified once.</p>
   * @public
   */
  categories?: RepositoryCategory[] | undefined;
}

/**
 * <p>The metadata that you apply to a resource to help you categorize and organize them. Each
 *          tag consists of a key and an optional value. You define both. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.</p>
 * @public
 */
export interface Tag {
  /**
   * <p>One part of a key-value pair that make up a tag. A <code>key</code> is a general label
   *          that acts like a category for more specific tag values.</p>
   * @public
   */
  Key?: string | undefined;

  /**
   * <p>The optional part of a key-value pair that make up a tag. A <code>value</code> acts as a
   *          descriptor within a tag category (key).</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * @public
 */
export interface CreatePremiumRepositoryRequest {
  /**
   * <p>The name to use for the premium repository. You can specify the name on its own (for
   *          example <code>nginx-web-app</code>) or prepend a namespace to group the repository into a
   *          category (for example <code>project-a/nginx-web-app</code>). You can give a premium
   *          repository the same name as a free repository in the same registry.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The details about the premium repository that are publicly visible in the
   *          Amazon ECR Public Gallery. A premium repository is listed in the Amazon ECR Public Gallery when it's
   *          <code>AVAILABLE</code> and at least one of its Amazon Web Services Marketplace products is public.</p>
   * @public
   */
  catalogData?: RepositoryCatalogDataInput | undefined;

  /**
   * <p>The list of Amazon Web Services Marketplace product IDs for the premium repository. You can specify from one to
   *          five product IDs. Your account must own each product, and each product must have an
   *          Amazon ECR Public Premium delivery option. You can't specify the same product ID more than
   *          once.</p>
   * @public
   */
  marketplaceProducts: string[] | undefined;

  /**
   * <p>The metadata that you apply to the premium repository to help categorize and organize
   *          your repositories. Each tag consists of a key and an optional value. You define both of
   *          them. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * <p>The catalog data for a repository. This data is publicly visible in the
 *          Amazon ECR Public Gallery.</p>
 * @public
 */
export interface RepositoryCatalogData {
  /**
   * <p>The short description of the repository.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The architecture tags that are associated with the repository.</p>
   *          <note>
   *             <p>Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For
   *             more information, see <code>RepositoryCatalogDataInput</code>.</p>
   *          </note>
   * @public
   */
  architectures?: string[] | undefined;

  /**
   * <p>The operating system tags that are associated with the repository.</p>
   *          <note>
   *             <p>Only supported operating system tags appear publicly in the Amazon ECR Public Gallery. For
   *             more information, see <code>RepositoryCatalogDataInput</code>.</p>
   *          </note>
   * @public
   */
  operatingSystems?: string[] | undefined;

  /**
   * <p>The URL that contains the logo that's associated with the repository.</p>
   * @public
   */
  logoUrl?: string | undefined;

  /**
   * <p>The longform description of the contents of the repository. This text appears in the
   *          repository details on the Amazon ECR Public Gallery.</p>
   * @public
   */
  aboutText?: string | undefined;

  /**
   * <p>The longform usage details of the contents of the repository. The usage text provides
   *          context for users of the repository.</p>
   * @public
   */
  usageText?: string | undefined;

  /**
   * <p>Indicates whether the repository is certified by Amazon Web Services Marketplace.</p>
   * @public
   */
  marketplaceCertified?: boolean | undefined;

  /**
   * <p>The categories that the repository belongs to in the Amazon ECR Public Gallery.</p>
   * @public
   */
  categories?: RepositoryCategory[] | undefined;

  /**
   * <p>The badges that apply to the repository, such as <code>FIPS</code> or
   *          <code>SBOM</code>.</p>
   * @public
   */
  badges?: RepositoryBadge[] | undefined;

  /**
   * <p>The types of artifacts that the repository contains, such as <code>IMAGE</code> or
   *          <code>HELM</code>.</p>
   * @public
   */
  artifactTypes?: RepositoryArtifactType[] | undefined;
}

/**
 * <p>An object that represents a premium repository.</p>
 * @public
 */
export interface PremiumRepository {
  /**
   * <p>The ARN for the premium repository. The ARN has the format
   *          <code>arn:aws:ecr-public::012345678910:premium-repository/repository-name</code>.</p>
   * @public
   */
  repositoryArn?: string | undefined;

  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          premium repository.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the premium repository.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The URI of the premium repository. You can use this URI for image <code>push</code> and
   *          <code>pull</code> operations.</p>
   * @public
   */
  repositoryUri?: string | undefined;

  /**
   * <p>The date and time, in JavaScript date format, when the premium repository was
   *          created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The Amazon Web Services Marketplace product IDs for the premium repository.</p>
   * @public
   */
  marketplaceProducts?: string[] | undefined;

  /**
   * <p>The repositories that are associated with the premium repository.</p>
   * @public
   */
  associatedRepositories?: AssociatedRepository[] | undefined;

  /**
   * <p>The state of the premium repository. A premium repository in the <code>DRAFT</code>
   *          state is only accessible to you. A premium repository in the <code>AVAILABLE</code> state
   *          is listed in the Amazon ECR Public Gallery when at least one of its Amazon Web Services Marketplace products is public. A
   *          premium repository in the <code>HIDDEN</code> state isn't listed in the
   *          Amazon ECR Public Gallery, but buyers with an active entitlement can still pull from it.</p>
   * @public
   */
  state?: RepositoryState | undefined;
}

/**
 * @public
 */
export interface CreatePremiumRepositoryResponse {
  /**
   * <p>The premium repository that was created.</p>
   * @public
   */
  premiumRepository?: PremiumRepository | undefined;

  /**
   * <p>The catalog data for the premium repository that was created.</p>
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * @public
 */
export interface CreateRepositoryRequest {
  /**
   * <p>The name to use for the repository. This appears publicly in the Amazon ECR Public Gallery.
   *          The repository name can be specified on its own (for example <code>nginx-web-app</code>) or
   *          prepended with a namespace to group the repository into a category (for example
   *             <code>project-a/nginx-web-app</code>).</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The details about the repository that are publicly visible in the
   *          Amazon ECR Public Gallery.</p>
   * @public
   */
  catalogData?: RepositoryCatalogDataInput | undefined;

  /**
   * <p>The metadata that you apply to each repository to help categorize and organize your
   *          repositories. Each tag consists of a key and an optional value. You define both of them.
   *          Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * <p>An object representing a repository.</p>
 * @public
 */
export interface Repository {
  /**
   * <p>The Amazon Resource Name (ARN) that identifies the repository. The ARN contains the <code>arn:aws:ecr</code> namespace, followed by the region of the repository, Amazon Web Services account ID of the repository owner, repository namespace, and repository name. For example, <code>arn:aws:ecr:region:012345678910:repository/test</code>.</p>
   * @public
   */
  repositoryArn?: string | undefined;

  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          repository.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The URI for the repository. You can use this URI for container image <code>push</code>
   *          and <code>pull</code> operations.</p>
   * @public
   */
  repositoryUri?: string | undefined;

  /**
   * <p>The date and time, in JavaScript date format, when the repository was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The repositories that are associated with this repository.</p>
   * @public
   */
  associatedRepositories?: AssociatedRepository[] | undefined;
}

/**
 * @public
 */
export interface CreateRepositoryResponse {
  /**
   * <p>The repository that was created.</p>
   * @public
   */
  repository?: Repository | undefined;

  /**
   * <p>The catalog data for the repository that was created.</p>
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * <p>Contains a CVSS score for a finding, including the base score, scoring vector, CVSS
 *          version, and the source of the score.</p>
 * @public
 */
export interface CvssScore {
  /**
   * <p>The base CVSS score that's used for the finding.</p>
   * @public
   */
  baseScore?: number | undefined;

  /**
   * <p>The vector string of the CVSS score.</p>
   * @public
   */
  scoringVector?: string | undefined;

  /**
   * <p>The source of the CVSS score.</p>
   * @public
   */
  source?: string | undefined;

  /**
   * <p>The version of CVSS that's used for the score.</p>
   * @public
   */
  version?: string | undefined;
}

/**
 * <p>Details about an adjustment that Amazon Inspector made to the CVSS score of a
 *          finding.</p>
 * @public
 */
export interface CvssScoreAdjustment {
  /**
   * <p>The metric that was used to adjust the CVSS score.</p>
   * @public
   */
  metric?: string | undefined;

  /**
   * <p>The reason that the CVSS score was adjusted.</p>
   * @public
   */
  reason?: string | undefined;
}

/**
 * <p>Contains the CVSS score that Amazon Inspector used for a finding, including its scoring
 *          vector, version, source, and any adjustments.</p>
 * @public
 */
export interface CvssScoreDetails {
  /**
   * <p>An object that contains details about the adjustments to the CVSS score.</p>
   * @public
   */
  adjustments?: CvssScoreAdjustment[] | undefined;

  /**
   * <p>The CVSS score.</p>
   * @public
   */
  score?: number | undefined;

  /**
   * <p>The source of the CVSS data.</p>
   * @public
   */
  scoreSource?: string | undefined;

  /**
   * <p>The vector for the CVSS score.</p>
   * @public
   */
  scoringVector?: string | undefined;

  /**
   * <p>The CVSS version that's used in scoring.</p>
   * @public
   */
  version?: string | undefined;
}

/**
 * @public
 */
export interface DeletePremiumRepositoryRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          premium repository to delete. If you do not specify a registry, the default public registry is assumed. You can specify only your own
   *          account ID. Cross-account access through a repository policy isn't supported for this
   *          operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the premium repository to delete.</p>
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface DeletePremiumRepositoryResponse {
  /**
   * <p>The premium repository that was deleted. Only the <code>registryId</code>,
   *          <code>repositoryName</code>, <code>repositoryArn</code>, <code>repositoryUri</code>, and
   *          <code>createdAt</code> fields are returned.</p>
   * @public
   */
  premiumRepository?: PremiumRepository | undefined;
}

/**
 * @public
 */
export interface DeletePremiumRepositoryPolicyRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          premium repository policy to delete. If you do not specify a registry, the default public registry is assumed. You can specify only your
   *          own account ID. Cross-account access through a repository policy isn't supported for this
   *          operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the premium repository that's associated with the repository policy to
   *          delete.</p>
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface DeletePremiumRepositoryPolicyResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The premium repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The JSON repository policy that was deleted from the premium repository.</p>
   * @public
   */
  policyText?: string | undefined;
}

/**
 * @public
 */
export interface DeleteRepositoryRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          repository to delete. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository to delete.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p> The force option can be used to delete a repository that contains images. If the force
   *          option is not used, the repository must be empty prior to deletion.</p>
   * @public
   */
  force?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteRepositoryResponse {
  /**
   * <p>The repository that was deleted.</p>
   * @public
   */
  repository?: Repository | undefined;
}

/**
 * @public
 */
export interface DeleteRepositoryPolicyRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          repository policy to delete. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository that's associated with the repository policy to
   *          delete.</p>
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface DeleteRepositoryPolicyResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The JSON repository policy that was deleted from the repository.</p>
   * @public
   */
  policyText?: string | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledImagesRequest {
  /**
   * <p>The name of the premium repository that contains the images to describe.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The registry alias of the publisher that owns the premium repository. The alias is the
   *          first part of the premium repository URI.</p>
   * @public
   */
  registryAlias: string | undefined;

  /**
   * <p>The list of image IDs for the requested premium repository. If you specify images with
   *          <code>imageIds</code>, you can't use <code>maxResults</code> or
   *          <code>nextToken</code>.</p>
   * @public
   */
  imageIds?: ImageIdentifier[] | undefined;

  /**
   * <p>The <code>nextToken</code> value that's returned from a previous paginated
   *          <code>DescribeEntitledImages</code> request where you used <code>maxResults</code> and the
   *          results exceeded the value of that parameter. Pagination continues from the end of the
   *          previous results that returned the <code>nextToken</code> value. If there are no more
   *          results to return, this value is <code>null</code>.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results that <code>DescribeEntitledImages</code> returns in
   *          paginated output. When you use this parameter, <code>DescribeEntitledImages</code> returns
   *          only <code>maxResults</code> results in a single page along with a <code>nextToken</code>
   *          response element. To see the remaining results, send another
   *          <code>DescribeEntitledImages</code> request with the returned <code>nextToken</code> value.
   *          You can specify a value between 1 and 1000. If you don't use
   *          this parameter, <code>DescribeEntitledImages</code> returns up to 100
   *          results and a <code>nextToken</code> value, if applicable.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>An object that describes an image in a premium repository that you're entitled to. It's
 *          returned by a <code>DescribeEntitledImages</code> operation.</p>
 * @public
 */
export interface EntitledImageDetail {
  /**
   * <p>The name of the premium repository where this image belongs.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The <code>sha256</code> digest of the image manifest.</p>
   * @public
   */
  imageDigest?: string | undefined;

  /**
   * <p>The list of tags that's associated with this image.</p>
   * @public
   */
  imageTags?: string[] | undefined;

  /**
   * <p>The size, in bytes, of the image in the repository. If the image is a manifest list,
   *          this is the max size of all manifests in the list.</p>
   * @public
   */
  imageSizeInBytes?: number | undefined;

  /**
   * <p>The date and time that the image was pushed to the repository.</p>
   * @public
   */
  imagePushedAt?: Date | undefined;

  /**
   * <p>The media type of the image manifest.</p>
   * @public
   */
  imageManifestMediaType?: string | undefined;

  /**
   * <p>The artifact media type of the image.</p>
   * @public
   */
  artifactMediaType?: string | undefined;

  /**
   * <p>The status of the image. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACTIVE</code>: The image isn't scheduled for
   *          deletion.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DEPRECATED</code>: The image is scheduled
   *          for deletion. Entitled buyers can still pull it until it's
   *          deleted.</p>
   *             </li>
   *          </ul>
   * @public
   */
  imageStatus?: ImageStatus | undefined;

  /**
   * <p>The date and time that the deprecated image is scheduled for deletion. This is the time
   *          of the <code>SetImageStatus</code> request plus the deprecation period. Amazon ECR deletes the
   *          image within 24 hours after this time. Amazon ECR returns this value only when the image status
   *          is <code>DEPRECATED</code>.</p>
   * @public
   */
  scheduledDeletionAt?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledImagesResponse {
  /**
   * <p>The name of the premium repository that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The registry alias that's associated with the request.</p>
   * @public
   */
  registryAlias?: string | undefined;

  /**
   * <p>A list of <code>EntitledImageDetail</code> objects that contain data about the
   *          images.</p>
   * @public
   */
  imageDetails: EntitledImageDetail[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *          <code>DescribeEntitledImages</code> request. When the results of a
   *          <code>DescribeEntitledImages</code> request exceed <code>maxResults</code>, you can use
   *          this value to retrieve the next page of results. If there are no more results to return,
   *          this value is <code>null</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledImageTagsRequest {
  /**
   * <p>The name of the premium repository that contains the image tags to describe.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The registry alias of the publisher that owns the premium repository. The alias is the
   *          first part of the premium repository URI.</p>
   * @public
   */
  registryAlias: string | undefined;

  /**
   * <p>The <code>nextToken</code> value that's returned from a previous paginated
   *          <code>DescribeEntitledImageTags</code> request where you used <code>maxResults</code> and
   *          the results exceeded the value of that parameter. Pagination continues from the end of the
   *          previous results that returned the <code>nextToken</code> value. If there are no more
   *          results to return, this value is <code>null</code>.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results that <code>DescribeEntitledImageTags</code> returns in
   *          paginated output. When you use this parameter, <code>DescribeEntitledImageTags</code>
   *          returns only <code>maxResults</code> results in a single page along with a
   *          <code>nextToken</code> response element. To see the remaining results, send another
   *          <code>DescribeEntitledImageTags</code> request with the returned <code>nextToken</code>
   *          value. You can specify a value between 1 and 1000. If you
   *          don't use this parameter, <code>DescribeEntitledImageTags</code> returns up to
   *          100 results and a <code>nextToken</code> value, if applicable.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>An object that describes the image tag details that are returned by a <code>DescribeImageTags</code> action.</p>
 * @public
 */
export interface ReferencedImageDetail {
  /**
   * <p>The <code>sha256</code> digest of the image manifest.</p>
   * @public
   */
  imageDigest?: string | undefined;

  /**
   * <p>The size, in bytes, of the image in the repository.</p>
   *          <p>If the image is a manifest list, this is the max size of all manifests in the
   *          list.</p>
   *          <note>
   *             <p>Beginning with Docker version 1.9, the Docker client compresses image layers before
   *             pushing them to a V2 Docker registry. The output of the <code>docker images</code>
   *             command shows the uncompressed image size, so it might return a larger image size than
   *             the image sizes that are returned by <code>DescribeImages</code>.</p>
   *          </note>
   * @public
   */
  imageSizeInBytes?: number | undefined;

  /**
   * <p>The date and time, expressed in standard JavaScript date format, which the current image
   *          tag was pushed to the repository at.</p>
   * @public
   */
  imagePushedAt?: Date | undefined;

  /**
   * <p>The media type of the image manifest.</p>
   * @public
   */
  imageManifestMediaType?: string | undefined;

  /**
   * <p>The artifact media type of the image.</p>
   * @public
   */
  artifactMediaType?: string | undefined;

  /**
   * <p>The status of the image. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACTIVE</code>: The image isn't scheduled for
   *          deletion.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DEPRECATED</code>: The image is scheduled
   *          for deletion. Entitled buyers can still pull it until it's
   *          deleted.</p>
   *             </li>
   *          </ul>
   * @public
   */
  imageStatus?: ImageStatus | undefined;

  /**
   * <p>The date and time that the deprecated image is scheduled for deletion. This is the time
   *          of the <code>SetImageStatus</code> request plus the deprecation period. Amazon ECR deletes the
   *          image within 24 hours after this time. Amazon ECR returns this value only when the image status
   *          is <code>DEPRECATED</code>.</p>
   * @public
   */
  scheduledDeletionAt?: Date | undefined;
}

/**
 * <p>An object that represents the image tag details for an image in a premium repository
 *          that you're entitled to.</p>
 * @public
 */
export interface EntitledImageTagDetail {
  /**
   * <p>The tag that's associated with the image.</p>
   * @public
   */
  imageTag?: string | undefined;

  /**
   * <p>The time stamp that indicates when the image tag was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>An object that describes the details of the image.</p>
   * @public
   */
  imageDetail?: ReferencedImageDetail | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledImageTagsResponse {
  /**
   * <p>The name of the premium repository that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The registry alias that's associated with the request.</p>
   * @public
   */
  registryAlias?: string | undefined;

  /**
   * <p>The image tag details for the images in the premium repository.</p>
   * @public
   */
  imageTagDetails: EntitledImageTagDetail[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *          <code>DescribeEntitledImageTags</code> request. When the results of a
   *          <code>DescribeEntitledImageTags</code> request exceed <code>maxResults</code>, you can use
   *          this value to retrieve the next page of results. If there are no more results to return,
   *          this value is <code>null</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledRepositoriesRequest {
  /**
   * <p>The <code>nextToken</code> value that's returned from a previous paginated
   *          <code>DescribeEntitledRepositories</code> request. Pagination continues from the end of the
   *          previous results. A <code>nextToken</code> is valid only for the account that received it.
   *          If the request fails with <code>InvalidParameterException</code> because the token no
   *          longer matches, start again without a <code>nextToken</code>.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results that <code>DescribeEntitledRepositories</code> returns in
   *          paginated output. You can specify a value between 1 and 1000.
   *          If you don't use this parameter, <code>DescribeEntitledRepositories</code> returns up to
   *          100 results. A page can contain fewer than <code>maxResults</code>
   *          results, or none, and still return a <code>nextToken</code>. Keep sending requests until
   *          <code>nextToken</code> is <code>null</code>.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>An object that describes a premium repository that you're entitled to through an Amazon Web Services Marketplace
 *          purchase.</p>
 * @public
 */
export interface EntitledRepository {
  /**
   * <p>The registry alias of the publisher that owns the premium repository.</p>
   * @public
   */
  registryAlias?: string | undefined;

  /**
   * <p>The name of the premium repository.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The ARN of the premium repository. This ARN doesn't contain an account ID. It has
   *          the format
   *          <code>arn:aws:ecr-public:::entitled-repository/registry-alias/repository-name</code>.</p>
   * @public
   */
  repositoryArn?: string | undefined;

  /**
   * <p>The URI of the premium repository. Use this URI to pull images from the
   *          repository.</p>
   * @public
   */
  repositoryUri?: string | undefined;

  /**
   * <p>The state of the premium repository. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>AVAILABLE</code>: The repository is shown in the Amazon ECR Public Gallery, and you can pull from it.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>HIDDEN</code>: The repository isn't shown in the Amazon ECR Public Gallery, but because you have an active entitlement, you can still pull from it.</p>
   *             </li>
   *          </ul>
   * @public
   */
  state?: RepositoryState | undefined;

  /**
   * <p>The ID of the Amazon Web Services Marketplace product that gives you access to the premium repository.</p>
   * @public
   */
  entitledViaProductId?: string | undefined;

  /**
   * <p>The display name of the publisher's registry. This value can be empty.</p>
   * @public
   */
  registryDisplayName?: string | undefined;
}

/**
 * @public
 */
export interface DescribeEntitledRepositoriesResponse {
  /**
   * <p>A list of premium repositories that you're entitled to. Each entry is a repository and
   *          product pair. A repository that you can access through more than one product appears once
   *          for each product, and the same pair can appear on more than one page. Group entries by
   *          <code>repositoryArn</code>.</p>
   * @public
   */
  repositories: EntitledRepository[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *          <code>DescribeEntitledRepositories</code> request. When the results of a
   *          <code>DescribeEntitledRepositories</code> request exceed <code>maxResults</code>, you can
   *          use this value to retrieve the next page of results. If there are no more results to
   *          return, this value is <code>null</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeImagesRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          repository where images are described. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The repository that contains the images to describe.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the repository. If you don't specify a type, Amazon ECR uses <code>FREE</code>.
   *          Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The list of image IDs for the requested repository.</p>
   * @public
   */
  imageIds?: ImageIdentifier[] | undefined;

  /**
   * <p>The <code>nextToken</code> value that's returned from a previous paginated
   *             <code>DescribeImages</code> request where <code>maxResults</code> was used and the
   *          results exceeded the value of that parameter. Pagination continues from the end of the
   *          previous results that returned the <code>nextToken</code> value. If there are no more
   *          results to return, this value is <code>null</code>. If you specify images with
   *             <code>imageIds</code>, you can't use this option.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of repository results that's returned by <code>DescribeImages</code>
   *          in paginated output. When this parameter is used, <code>DescribeImages</code> only returns
   *             <code>maxResults</code> results in a single page along with a <code>nextToken</code>
   *          response element. You can see the remaining results of the initial request by sending
   *          another <code>DescribeImages</code> request with the returned <code>nextToken</code> value.
   *          This value can be between 1 and 1000. If this parameter isn't
   *          used, then <code>DescribeImages</code> returns up to 100 results and a
   *             <code>nextToken</code> value, if applicable. If you specify images with
   *             <code>imageIds</code>, you can't use this option.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>An object that describes an image that's returned by a <code>DescribeImages</code>
 *          operation.</p>
 * @public
 */
export interface ImageDetail {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry where this image
   *          belongs.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository where this image belongs.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The type of the repository.</p>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The <code>sha256</code> digest of the image manifest.</p>
   * @public
   */
  imageDigest?: string | undefined;

  /**
   * <p>The list of tags that's associated with this image.</p>
   * @public
   */
  imageTags?: string[] | undefined;

  /**
   * <p>The size, in bytes, of the image in the repository.</p>
   *          <p>If the image is a manifest list, this is the max size of all manifests in the
   *          list.</p>
   *          <note>
   *             <p>Beginning with Docker version 1.9, the Docker client compresses image layers before
   *             pushing them to a V2 Docker registry. The output of the <code>docker images</code>
   *             command shows the uncompressed image size, so it might return a larger image size than
   *             the image sizes that are returned by <code>DescribeImages</code>.</p>
   *          </note>
   * @public
   */
  imageSizeInBytes?: number | undefined;

  /**
   * <p>The date and time, expressed in standard JavaScript date format, that the current image
   *          was pushed to the repository at. </p>
   * @public
   */
  imagePushedAt?: Date | undefined;

  /**
   * <p>The media type of the image manifest.</p>
   * @public
   */
  imageManifestMediaType?: string | undefined;

  /**
   * <p>The artifact media type of the image.</p>
   * @public
   */
  artifactMediaType?: string | undefined;

  /**
   * <p>The digest of the manifest that this image refers to as its subject.</p>
   * @public
   */
  subjectManifestDigest?: string | undefined;

  /**
   * <p>The status of the image. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACTIVE</code>: The image isn't scheduled for
   *          deletion.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DEPRECATED</code>: The image is scheduled
   *          for deletion. Entitled buyers can still pull it until it's
   *          deleted.</p>
   *             </li>
   *          </ul>
   * @public
   */
  imageStatus?: ImageStatus | undefined;

  /**
   * <p>The date and time that the deprecated image is scheduled for deletion. This is the time
   *          of the <code>SetImageStatus</code> request plus the deprecation period. Amazon ECR deletes the
   *          image within 24 hours after this time. Amazon ECR returns this value only when the image status
   *          is <code>DEPRECATED</code>.</p>
   * @public
   */
  scheduledDeletionAt?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeImagesResponse {
  /**
   * <p>A list of <code>ImageDetail</code> objects that contain data about the
   *          image.</p>
   * @public
   */
  imageDetails?: ImageDetail[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future <code>DescribeImages</code>
   *          request. When the results of a <code>DescribeImages</code> request exceed
   *             <code>maxResults</code>, you can use this value to retrieve the next page of results. If
   *          there are no more results to return, this value is <code>null</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeImageScanFindingsRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          repository where the image is. If you do not specify a registry, the default public registry is assumed. You can specify only your own
   *          account ID. Cross-account access through a repository policy isn't supported for this
   *          operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The repository that contains the image to describe scan findings for.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the repository. Currently, image scanning is supported only for premium
   *          repositories, so you must specify <code>PREMIUM</code>. If you don't specify a type, Amazon ECR
   *          uses <code>FREE</code>, and the request fails with <code>ValidationException</code>.</p>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The image ID of the image to describe scan findings for.</p>
   * @public
   */
  imageId: ImageIdentifier | undefined;

  /**
   * <p>The <code>nextToken</code> value that's returned from a previous paginated
   *          <code>DescribeImageScanFindings</code> request where you used <code>maxResults</code> and
   *          the results exceeded the value of that parameter. Pagination continues from the end of the
   *          previous results that returned the <code>nextToken</code> value. If there are no more
   *          results to return, this value is <code>null</code>.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results that <code>DescribeImageScanFindings</code> returns in
   *          paginated output. When you use this parameter, <code>DescribeImageScanFindings</code>
   *          returns only <code>maxResults</code> results in a single page along with a
   *          <code>nextToken</code> response element. To see the remaining results, send another
   *          <code>DescribeImageScanFindings</code> request with the returned <code>nextToken</code>
   *          value. You can specify a value between 1 and 100. If you don't use this parameter,
   *          <code>DescribeImageScanFindings</code> returns up to 100 results and a
   *          <code>nextToken</code> value, if applicable.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Contains information about a vulnerable package in the image, including its name,
 *          version, architecture, and source layer, and the version that fixes the
 *          vulnerability.</p>
 * @public
 */
export interface VulnerablePackage {
  /**
   * <p>The architecture of the vulnerable package.</p>
   * @public
   */
  arch?: string | undefined;

  /**
   * <p>The epoch of the vulnerable package.</p>
   * @public
   */
  epoch?: number | undefined;

  /**
   * <p>The file path of the vulnerable package.</p>
   * @public
   */
  filePath?: string | undefined;

  /**
   * <p>The name of the vulnerable package.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The package manager of the vulnerable package.</p>
   * @public
   */
  packageManager?: string | undefined;

  /**
   * <p>The release of the vulnerable package.</p>
   * @public
   */
  release?: string | undefined;

  /**
   * <p>The source layer hash of the vulnerable package.</p>
   * @public
   */
  sourceLayerHash?: string | undefined;

  /**
   * <p>The version of the vulnerable package.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>The version of the package that contains the vulnerability fix.</p>
   * @public
   */
  fixedInVersion?: string | undefined;
}

/**
 * <p>Contains the details of a package vulnerability, including its ID, CVSS scores, vendor
 *          severity, and the packages it affects.</p>
 * @public
 */
export interface PackageVulnerabilityDetails {
  /**
   * <p>An object that contains details about the CVSS score of a finding.</p>
   * @public
   */
  cvss?: CvssScore[] | undefined;

  /**
   * <p>One or more URLs that contain details about this vulnerability type.</p>
   * @public
   */
  referenceUrls?: string[] | undefined;

  /**
   * <p>One or more vulnerabilities related to the one identified in this finding.</p>
   * @public
   */
  relatedVulnerabilities?: string[] | undefined;

  /**
   * <p>The source of the vulnerability information.</p>
   * @public
   */
  source?: string | undefined;

  /**
   * <p>A URL to the source of the vulnerability information.</p>
   * @public
   */
  sourceUrl?: string | undefined;

  /**
   * <p>The date and time that this vulnerability was first added to the vendor's
   *          database.</p>
   * @public
   */
  vendorCreatedAt?: Date | undefined;

  /**
   * <p>The severity the vendor has given to this vulnerability type.</p>
   * @public
   */
  vendorSeverity?: string | undefined;

  /**
   * <p>The date and time the vendor last updated this vulnerability in their database.</p>
   * @public
   */
  vendorUpdatedAt?: Date | undefined;

  /**
   * <p>The ID given to this vulnerability.</p>
   * @public
   */
  vulnerabilityId?: string | undefined;

  /**
   * <p>The packages impacted by this vulnerability.</p>
   * @public
   */
  vulnerablePackages?: VulnerablePackage[] | undefined;
}

/**
 * <p>Contains the recommended action to remediate a finding and a URL with more information
 *          about it.</p>
 * @public
 */
export interface Recommendation {
  /**
   * <p>The URL address to the CVE remediation recommendations.</p>
   * @public
   */
  url?: string | undefined;

  /**
   * <p>The recommended course of action to remediate the finding.</p>
   * @public
   */
  text?: string | undefined;
}

/**
 * <p>Contains details about how to remediate a finding, including the recommended action and
 *          a URL with more information.</p>
 * @public
 */
export interface Remediation {
  /**
   * <p>An object that contains information about the recommended course of action to remediate
   *          the finding.</p>
   * @public
   */
  recommendation?: Recommendation | undefined;
}

/**
 * <p>Contains details about the resource involved in a finding. For an image scan finding,
 *          this is the container image.</p>
 * @public
 */
export interface ResourceDetails {
  /**
   * <p>An object that contains details about the container image involved in the
   *          finding.</p>
   * @public
   */
  containerImage?: ContainerImageDetails | undefined;
}

/**
 * <p>Contains the type of the resource involved in a finding and details about it, such as
 *          the container image.</p>
 * @public
 */
export interface Resource {
  /**
   * <p>An object that contains details about the resource involved in a finding.</p>
   * @public
   */
  details?: ResourceDetails | undefined;

  /**
   * <p>The type of resource.</p>
   * @public
   */
  type?: string | undefined;
}

/**
 * <p>Contains the CVSS score details, including the scoring vector, version, and any
 *          adjustments, that Amazon Inspector used to score a finding.</p>
 * @public
 */
export interface ScoreDetails {
  /**
   * <p>An object that contains details about the CVSS score given to a finding.</p>
   * @public
   */
  cvss?: CvssScoreDetails | undefined;
}

/**
 * <p>Contains the details of one vulnerability found in an image, including its severity,
 *          score, affected packages, and remediation.</p>
 * @public
 */
export interface ImageScanFinding {
  /**
   * <p>The Amazon Web Services account ID that's associated with the image.</p>
   * @public
   */
  awsAccountId?: string | undefined;

  /**
   * <p>The ID of the finding.</p>
   * @public
   */
  findingId?: string | undefined;

  /**
   * <p>The description of the finding.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The date and time that the finding was first observed.</p>
   * @public
   */
  firstObservedAt?: Date | undefined;

  /**
   * <p>The date and time that the finding was last observed.</p>
   * @public
   */
  lastObservedAt?: Date | undefined;

  /**
   * <p>An object that contains the details of a package vulnerability finding.</p>
   * @public
   */
  packageVulnerabilityDetails?: PackageVulnerabilityDetails | undefined;

  /**
   * <p>An object that contains the details about how to remediate a finding.</p>
   * @public
   */
  remediation?: Remediation | undefined;

  /**
   * <p>Contains information about the resources involved in a finding.</p>
   * @public
   */
  resources?: Resource[] | undefined;

  /**
   * <p>The Amazon Inspector score that's assigned to the finding.</p>
   * @public
   */
  score?: number | undefined;

  /**
   * <p>An object that contains the details of the Amazon Inspector score.</p>
   * @public
   */
  scoreDetails?: ScoreDetails | undefined;

  /**
   * <p>The severity of the finding.</p>
   * @public
   */
  severity?: string | undefined;

  /**
   * <p>The status of the finding.</p>
   * @public
   */
  status?: string | undefined;

  /**
   * <p>The title of the finding.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The type of the finding.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The date and time the finding was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>Details on whether a fix is available through a version update. This value can be
   *          <code>YES</code>, <code>NO</code>, or <code>PARTIAL</code>. A <code>PARTIAL</code> fix
   *          means that some, but not all, of the packages identified in the finding have fixes
   *          available through updated versions.</p>
   * @public
   */
  fixAvailable?: string | undefined;

  /**
   * <p>If a finding discovered in your environment has an exploit available. This value can be
   *          <code>YES</code> or <code>NO</code>.</p>
   * @public
   */
  exploitAvailable?: string | undefined;
}

/**
 * <p>Contains the results of an image scan, including the findings, the counts of findings by
 *          severity, and when the scan completed.</p>
 * @public
 */
export interface ImageScanFindings {
  /**
   * <p>The time when the last image scan was completed.</p>
   * @public
   */
  imageScanCompletedAt?: Date | undefined;

  /**
   * <p>The time when the vulnerability data was last scanned.</p>
   * @public
   */
  vulnerabilitySourceUpdatedAt?: Date | undefined;

  /**
   * <p>The image vulnerability counts, sorted by severity.</p>
   * @public
   */
  findingSeverityCounts?: Partial<Record<FindingSeverity, number>> | undefined;

  /**
   * <p>The findings from the image scan.</p>
   * @public
   */
  findings?: ImageScanFinding[] | undefined;
}

/**
 * <p>Contains the current status of an image scan and a description of that status.</p>
 * @public
 */
export interface ImageScanStatus {
  /**
   * <p>The current state of the image scan. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACTIVE</code>: The scan is complete and the findings are available. Amazon ECR keeps the findings up to date as new vulnerabilities are published.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PENDING</code>: The scan is in progress, and the findings aren't available yet.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>COMPLETE</code>: The scan completed successfully.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAILED</code>: The scan failed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>UNSUPPORTED_IMAGE</code>: The image can't be scanned because its media type, operating system, or package manager isn't supported.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FINDINGS_UNAVAILABLE</code>: The findings aren't available for the image.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SCAN_ELIGIBILITY_EXPIRED</code>: The image is no longer eligible for scanning, so its findings aren't updated.</p>
   *             </li>
   *          </ul>
   * @public
   */
  status?: ScanStatus | undefined;

  /**
   * <p>The description of the image scan status.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface DescribeImageScanFindingsResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The image ID that's associated with the request.</p>
   * @public
   */
  imageId?: ImageIdentifier | undefined;

  /**
   * <p>The current state of the scan.</p>
   * @public
   */
  imageScanStatus: ImageScanStatus | undefined;

  /**
   * <p>The information about the last completed image scan.</p>
   * @public
   */
  imageScanFindings?: ImageScanFindings | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *          <code>DescribeImageScanFindings</code> request. When the results of a
   *          <code>DescribeImageScanFindings</code> request exceed <code>maxResults</code>, you can use
   *          this value to retrieve the next page of results. If there are no more results to return,
   *          this value is <code>null</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeImageTagsRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          repository where images are described. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository that contains the image tag details to describe.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the repository. If you don't specify a type, Amazon ECR uses <code>FREE</code>.
   *          Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The <code>nextToken</code> value that's returned from a previous paginated
   *             <code>DescribeImageTags</code> request where <code>maxResults</code> was used and the
   *          results exceeded the value of that parameter. Pagination continues from the end of the
   *          previous results that returned the <code>nextToken</code> value. If there are no more
   *          results to return, this value is <code>null</code>. If you specify images with
   *             <code>imageIds</code>, you can't use this option.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of repository results that's returned by
   *             <code>DescribeImageTags</code> in paginated output. When this parameter is used,
   *             <code>DescribeImageTags</code> only returns <code>maxResults</code> results in a single
   *          page along with a <code>nextToken</code> response element. You can see the remaining
   *          results of the initial request by sending another <code>DescribeImageTags</code> request
   *          with the returned <code>nextToken</code> value. This value can be between 1
   *          and 1000. If this parameter isn't used, then <code>DescribeImageTags</code>
   *          returns up to 100 results and a <code>nextToken</code> value, if
   *          applicable. If you specify images with <code>imageIds</code>, you can't use this
   *          option.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>An object that represents the image tag details for an image.</p>
 * @public
 */
export interface ImageTagDetail {
  /**
   * <p>The tag that's associated with the image.</p>
   * @public
   */
  imageTag?: string | undefined;

  /**
   * <p>The time stamp that indicates when the image tag was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>An object that describes the details of an image.</p>
   * @public
   */
  imageDetail?: ReferencedImageDetail | undefined;
}

/**
 * @public
 */
export interface DescribeImageTagsResponse {
  /**
   * <p>The image tag details for the images in the requested repository.</p>
   * @public
   */
  imageTagDetails?: ImageTagDetail[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future <code>DescribeImageTags</code>
   *          request. When the results of a <code>DescribeImageTags</code> request exceed
   *             <code>maxResults</code>, you can use this value to retrieve the next page of results. If
   *          there are no more results to return, this value is <code>null</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribePremiumRepositoriesRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          premium repositories to describe. If you do not specify a registry, the default public registry is assumed. You can specify only your own
   *          account ID. Cross-account access through a repository policy isn't supported for this
   *          operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The names of the premium repositories to describe. If this parameter isn't specified,
   *          all premium repositories in the registry are described. If you specify repository names,
   *          you can't use <code>maxResults</code> or <code>nextToken</code>.</p>
   * @public
   */
  repositoryNames?: string[] | undefined;

  /**
   * <p>The maximum number of results that <code>DescribePremiumRepositories</code> returns in
   *          paginated output. When you use this parameter, <code>DescribePremiumRepositories</code>
   *          returns only <code>maxResults</code> results in a single page along with a
   *          <code>nextToken</code> response element. To see the remaining results, send another
   *          <code>DescribePremiumRepositories</code> request with the returned <code>nextToken</code>
   *          value. You can specify a value between 1 and 1000. If you
   *          don't use this parameter, <code>DescribePremiumRepositories</code> returns up to
   *          100 results and a <code>nextToken</code> value, if applicable.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value that's returned from a previous paginated
   *          <code>DescribePremiumRepositories</code> request where you used <code>maxResults</code> and
   *          the results exceeded the value of that parameter. Pagination continues from the end of the
   *          previous results that returned the <code>nextToken</code> value. If there are no more
   *          results to return, this value is <code>null</code>.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribePremiumRepositoriesResponse {
  /**
   * <p>A list of premium repository objects that describe the premium repositories.</p>
   * @public
   */
  repositories: PremiumRepository[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *          <code>DescribePremiumRepositories</code> request. When the results of a
   *          <code>DescribePremiumRepositories</code> request exceed <code>maxResults</code>, you can
   *          use this value to retrieve the next page of results. If there are no more results to
   *          return, this value is <code>null</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeRegistriesRequest {
  /**
   * <p>The <code>nextToken</code> value that's returned from a previous paginated
   *             <code>DescribeRegistries</code> request where <code>maxResults</code> was used and the
   *          results exceeded the value of that parameter. Pagination continues from the end of the
   *          previous results that returned the <code>nextToken</code> value. If there are no more
   *          results to return, this value is <code>null</code>.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of repository results that's returned by
   *             <code>DescribeRegistries</code> in paginated output. When this parameter is used,
   *             <code>DescribeRegistries</code> only returns <code>maxResults</code> results in a single
   *          page along with a <code>nextToken</code> response element. The remaining results of the
   *          initial request can be seen by sending another <code>DescribeRegistries</code> request with
   *          the returned <code>nextToken</code> value. This value can be between 1 and
   *          1000. If this parameter isn't used, then <code>DescribeRegistries</code>
   *          returns up to 100 results and a <code>nextToken</code> value, if
   *          applicable.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>An object representing the aliases for a public registry. A public registry is given an
 *          alias when it's created. However, a custom alias can be set using the Amazon ECR console. For
 *          more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/public/public-registries.html">Public registries</a> in the
 *             <i>Amazon Elastic Container Registry Public User Guide</i>.</p>
 * @public
 */
export interface RegistryAlias {
  /**
   * <p>The name of the registry alias.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The status of the registry alias.</p>
   * @public
   */
  status: RegistryAliasStatus | undefined;

  /**
   * <p>Indicates whether the registry alias is the primary alias for the registry. If true, the
   *          alias is the primary registry alias and is displayed in both the repository URL and the
   *          image URI used in the <code>docker pull</code> commands on the Amazon ECR Public Gallery.</p>
   *          <note>
   *             <p>A registry alias that isn't the primary registry alias can be used in the repository
   *             URI in a <code>docker pull</code> command.</p>
   *          </note>
   * @public
   */
  primaryRegistryAlias: boolean | undefined;

  /**
   * <p>Indicates whether the registry alias is the default alias for the registry. When the
   *          first public repository is created, your public registry is assigned a default registry
   *          alias.</p>
   * @public
   */
  defaultRegistryAlias: boolean | undefined;
}

/**
 * <p>The details of a public registry.</p>
 * @public
 */
export interface Registry {
  /**
   * <p>The Amazon Web Services account ID that's associated with the registry.
   *          If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the public registry.</p>
   * @public
   */
  registryArn: string | undefined;

  /**
   * <p>The URI of a public registry. The URI contains a universal prefix and the registry
   *          alias.</p>
   * @public
   */
  registryUri: string | undefined;

  /**
   * <p>Indicates whether the account is a verified Amazon Web Services Marketplace vendor. If an account is verified,
   *          each public repository receives a verified account badge on the
   *          Amazon ECR Public Gallery.</p>
   * @public
   */
  verified: boolean | undefined;

  /**
   * <p>An array of objects that represents the aliases for a public registry.</p>
   * @public
   */
  aliases: RegistryAlias[] | undefined;

  /**
   * <p>Indicates whether the registry is enabled for premium repositories.</p>
   * @public
   */
  premiumStatus?: RegistryPremiumStatus | undefined;

  /**
   * <p>The URI of the endpoint for the premium repositories in the registry.</p>
   * @public
   */
  premiumRegistryUri?: string | undefined;
}

/**
 * @public
 */
export interface DescribeRegistriesResponse {
  /**
   * <p>An object that contains the details for a public registry.</p>
   * @public
   */
  registries: Registry[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *             <code>DescribeRepositories</code> request. If the results of a
   *             <code>DescribeRepositories</code> request exceed <code>maxResults</code>, you can use
   *          this value to retrieve the next page of results. If there are no more results, this value
   *          is <code>null</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeRepositoriesRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the registry that contains the repositories
   *          to be described. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>A list of repositories to describe. If this parameter is omitted, then all repositories
   *          in a registry are described.</p>
   * @public
   */
  repositoryNames?: string[] | undefined;

  /**
   * <p>The <code>nextToken</code> value that's returned from a previous paginated
   *             <code>DescribeRepositories</code> request where <code>maxResults</code> was used and the
   *          results exceeded the value of that parameter. Pagination continues from the end of the
   *          previous results that returned the <code>nextToken</code> value. If there are no more
   *          results to return, this value is <code>null</code>. If you specify repositories with
   *             <code>repositoryNames</code>, you can't use this option.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of repository results that's returned by
   *             <code>DescribeRepositories</code> in paginated output. When this parameter is used,
   *             <code>DescribeRepositories</code> only returns <code>maxResults</code> results in a
   *          single page along with a <code>nextToken</code> response element. You can see the remaining
   *          results of the initial request by sending another <code>DescribeRepositories</code> request
   *          with the returned <code>nextToken</code> value. This value can be between 1
   *          and 1000. If this parameter isn't used, then <code>DescribeRepositories</code>
   *          returns up to 100 results and a <code>nextToken</code> value, if
   *          applicable. If you specify repositories with <code>repositoryNames</code>, you can't use
   *          this option.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface DescribeRepositoriesResponse {
  /**
   * <p>A list of repository objects corresponding to valid repositories.</p>
   * @public
   */
  repositories?: Repository[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *             <code>DescribeRepositories</code> request. When the results of a
   *             <code>DescribeRepositories</code> request exceed <code>maxResults</code>, this value can
   *          be used to retrieve the next page of results. If there are no more results to return, this
   *          value is <code>null</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateRepositoriesRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          repositories to disassociate. If you do not specify a registry, the default public registry is assumed. You can specify only your own
   *          account ID. Cross-account access through a repository policy isn't supported for this
   *          operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the source repository.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the source repository. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  repositoryType: RepositoryType | undefined;

  /**
   * <p>The name of the repository to disassociate from the source repository.</p>
   * @public
   */
  associatedRepositoryName: string | undefined;

  /**
   * <p>The type of the repository to disassociate from the source repository. Valid
   *          values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  associatedRepositoryType: RepositoryType | undefined;
}

/**
 * @public
 */
export interface DisassociateRepositoriesResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the source repository.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The type of the source repository.</p>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The name of the repository that was disassociated from the source repository.</p>
   * @public
   */
  associatedRepositoryName?: string | undefined;

  /**
   * <p>The type of the repository that was disassociated from the source repository.</p>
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
   * <p>An authorization token data object that corresponds to a public registry.</p>
   * @public
   */
  authorizationData?: AuthorizationData | undefined;
}

/**
 * @public
 */
export interface GetDownloadUrlForPublisherReportRequest {
  /**
   * <p>The ID of the publisher report to download.</p>
   * @public
   */
  reportId: string | undefined;
}

/**
 * @public
 */
export interface GetDownloadUrlForPublisherReportResponse {
  /**
   * <p>The ID of the publisher report.</p>
   * @public
   */
  reportId: string | undefined;

  /**
   * <p>The URL that you can use to download the publisher report. The URL is valid for up to
   *          one hour and can expire sooner. If the download fails, call
   *          <code>GetDownloadUrlForPublisherReport</code> again.</p>
   * @public
   */
  downloadUrl: string | undefined;
}

/**
 * @public
 */
export interface GetPremiumRepositoryCatalogDataRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          premium repository. If you do not specify a registry, the default public registry is assumed. You can specify only your own account ID.
   *          Cross-account access through a repository policy isn't supported for this operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the premium repository to retrieve the catalog data for.</p>
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface GetPremiumRepositoryCatalogDataResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The premium repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The catalog data that's associated with the premium repository.</p>
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * @public
 */
export interface GetPremiumRepositoryPolicyRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          premium repository. If you do not specify a registry, the default public registry is assumed. You can specify only your own account ID.
   *          Cross-account access through a repository policy isn't supported for this operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the premium repository with the policy to retrieve.</p>
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface GetPremiumRepositoryPolicyResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The premium repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The repository policy text that's associated with the premium repository. The policy
   *          text is in JSON format.</p>
   * @public
   */
  policyText?: string | undefined;
}

/**
 * @public
 */
export interface GetRegistryCatalogDataRequest {}

/**
 * <p>The metadata for a public registry.</p>
 * @public
 */
export interface RegistryCatalogData {
  /**
   * <p>The display name for a public registry. This appears on the Amazon ECR Public Gallery.</p>
   *          <important>
   *             <p>Only accounts that have the verified account badge can have a registry display
   *             name.</p>
   *          </important>
   * @public
   */
  displayName?: string | undefined;

  /**
   * <p>The description of the public registry.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The URL of the logo for the public registry.</p>
   * @public
   */
  logoUrl?: string | undefined;
}

/**
 * @public
 */
export interface GetRegistryCatalogDataResponse {
  /**
   * <p>The catalog metadata for the public registry.</p>
   * @public
   */
  registryCatalogData: RegistryCatalogData | undefined;
}

/**
 * @public
 */
export interface GetRepositoryCatalogDataRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the registry that contains the repositories
   *          to be described. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository to retrieve the catalog metadata for.</p>
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface GetRepositoryCatalogDataResponse {
  /**
   * <p>The catalog metadata for the repository.</p>
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * @public
 */
export interface GetRepositoryPolicyRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          repository. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository with the policy to retrieve.</p>
   * @public
   */
  repositoryName: string | undefined;
}

/**
 * @public
 */
export interface GetRepositoryPolicyResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The repository policy text that's associated with the repository. The policy text will
   *          be in JSON format.</p>
   * @public
   */
  policyText?: string | undefined;
}

/**
 * <p>An object that represents an Amazon ECR image.</p>
 * @public
 */
export interface Image {
  /**
   * <p>The Amazon Web Services account ID that's associated with the registry containing the image.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository that's associated with the image.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The type of the repository.</p>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>An object that contains the image tag and image digest associated with an image.</p>
   * @public
   */
  imageId?: ImageIdentifier | undefined;

  /**
   * <p>The image manifest that's associated with the image.</p>
   * @public
   */
  imageManifest?: string | undefined;

  /**
   * <p>The manifest media type of the image.</p>
   * @public
   */
  imageManifestMediaType?: string | undefined;

  /**
   * <p>The digest of the manifest that this image refers to as its subject.</p>
   * @public
   */
  subjectManifestDigest?: string | undefined;
}

/**
 * @public
 */
export interface InitiateLayerUploadRequest {
  /**
   * <p>The Amazon Web Services account ID, or registry alias, that's associated with the registry to which
   *          you intend to upload layers. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository that you want to upload layers to.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the repository. If you don't specify a type, Amazon ECR uses <code>FREE</code>.
   *          Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  repositoryType?: RepositoryType | undefined;
}

/**
 * @public
 */
export interface InitiateLayerUploadResponse {
  /**
   * <p>The upload ID for the layer upload. This parameter is passed to further <code>UploadLayerPart</code> and <code>CompleteLayerUpload</code> operations.</p>
   * @public
   */
  uploadId?: string | undefined;

  /**
   * <p>The size, in bytes, that Amazon ECR expects future layer part uploads to be.</p>
   * @public
   */
  partSize?: number | undefined;
}

/**
 * @public
 */
export interface ListPublisherReportsRequest {
  /**
   * <p>The type of report to list. If you don't specify a type, reports of all types are
   *          listed. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>SUMMARY</code>: The number of pulls and version checks for each
   *                image.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>TRENDS</code>: The same counts for each image, broken down by the country,
   *                cloud provider, client, domain and company of the puller.</p>
   *             </li>
   *          </ul>
   * @public
   */
  reportType?: PublisherReportType | undefined;

  /**
   * <p>The time period that each report covers. If you don't specify a granularity, reports of
   *          all granularities are listed. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>WEEKLY</code>: Each report covers one week, from Monday to Sunday.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>MONTHLY</code>: Each report covers one calendar month.</p>
   *             </li>
   *          </ul>
   * @public
   */
  granularity?: PublisherReportGranularity | undefined;

  /**
   * <p>The maximum number of results that <code>ListPublisherReports</code> returns in
   *          paginated output. When you use this parameter, <code>ListPublisherReports</code> returns
   *          only <code>maxResults</code> results in a single page along with a <code>nextToken</code>
   *          response element. To see the remaining results, send another
   *          <code>ListPublisherReports</code> request with the returned <code>nextToken</code> value.
   *          You can specify a value between 1 and 1000. If you don't use
   *          this parameter, <code>ListPublisherReports</code> returns up to 100
   *          results and a <code>nextToken</code> value, if applicable. A page can contain fewer than <code>maxResults</code> reports, so use <code>nextToken</code> to check for more.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value that's returned from a previous paginated
   *          <code>ListPublisherReports</code> request. Pagination continues from the end of the
   *          previous results. You must specify the same <code>reportType</code> and
   *          <code>granularity</code> values as the request that returned the token; otherwise, the
   *          request fails with <code>InvalidParameterException</code>.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is only used to retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>The first and last dates of the time period that a publisher report covers. Both dates
 *          are included in the period.</p>
 * @public
 */
export interface PublisherReportPeriod {
  /**
   * <p>The first date of the period, in UTC, in the format <code>YYYY-MM-DD</code>. For
   *          example, <code>2026-10-01</code>.</p>
   * @public
   */
  startDate: string | undefined;

  /**
   * <p>The last date of the period, in UTC, in the format <code>YYYY-MM-DD</code>. For
   *          example, <code>2026-10-31</code>.</p>
   * @public
   */
  endDate: string | undefined;
}

/**
 * <p>An object that describes a publisher report for a public registry.</p>
 * @public
 */
export interface PublisherReport {
  /**
   * <p>The ID of the report. Use this ID with <code>GetDownloadUrlForPublisherReport</code> to
   *          download the report.</p>
   * @public
   */
  reportId: string | undefined;

  /**
   * <p>The type of the report. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>SUMMARY</code>: The number of pulls and version checks for each
   *                image.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>TRENDS</code>: The same counts for each image, broken down by the country,
   *                cloud provider, client, domain and company of the puller.</p>
   *             </li>
   *          </ul>
   * @public
   */
  reportType: PublisherReportType | undefined;

  /**
   * <p>The time period that the report covers. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>WEEKLY</code>: Each report covers one week, from Monday to Sunday.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>MONTHLY</code>: Each report covers one calendar month.</p>
   *             </li>
   *          </ul>
   * @public
   */
  granularity: PublisherReportGranularity | undefined;

  /**
   * <p>The first and last dates of the time period that the report covers.</p>
   * @public
   */
  period: PublisherReportPeriod | undefined;

  /**
   * <p>The size of the compressed report file, in bytes.</p>
   * @public
   */
  sizeInBytes: number | undefined;

  /**
   * <p>The date and time that the report was created.</p>
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface ListPublisherReportsResponse {
  /**
   * <p>A list of publisher reports.</p>
   * @public
   */
  reports: PublisherReport[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *          <code>ListPublisherReports</code> request. When the results of a
   *          <code>ListPublisherReports</code> request exceed <code>maxResults</code>, you can use this
   *          value to retrieve the next page of results. If there are no more results to return, this
   *          value is <code>null</code>.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) that identifies the resource to list the tags for. Currently, the
   *          supported resource is an Amazon ECR Public repository.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>The tags for the resource.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface PutImageRequest {
  /**
   * <p>The Amazon Web Services account ID, or registry alias, that's associated with the public registry that
   *          contains the repository where the image is put. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository where the image is put.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the repository. If you don't specify a type, Amazon ECR uses <code>FREE</code>.
   *          Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The image manifest that corresponds to the image to be uploaded.</p>
   * @public
   */
  imageManifest: string | undefined;

  /**
   * <p>The media type of the image manifest. If you push an image manifest that doesn't contain
   *          the <code>mediaType</code> field, you must specify the <code>imageManifestMediaType</code>
   *          in the request.</p>
   * @public
   */
  imageManifestMediaType?: string | undefined;

  /**
   * <p>The tag to associate with the image. This parameter is optional.</p>
   * @public
   */
  imageTag?: string | undefined;

  /**
   * <p>The image digest of the image manifest that corresponds to the image.</p>
   * @public
   */
  imageDigest?: string | undefined;
}

/**
 * @public
 */
export interface PutImageResponse {
  /**
   * <p>Details of the image uploaded.</p>
   * @public
   */
  image?: Image | undefined;
}

/**
 * @public
 */
export interface PutPremiumRepositoryCatalogDataRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          premium repository. If you do not specify a registry, the default public registry is assumed. You can specify only your own account ID.
   *          Cross-account access through a repository policy isn't supported for this operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the premium repository to create or update the catalog data for.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>An object that contains the catalog data to update for the premium repository. Fields
   *          that you leave out aren't changed. To remove the logo, specify an empty
   *          <code>logoImageBlob</code>.</p>
   * @public
   */
  catalogData: RepositoryCatalogDataInput | undefined;
}

/**
 * @public
 */
export interface PutPremiumRepositoryCatalogDataResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The premium repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The full catalog data of the premium repository after the update.</p>
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * @public
 */
export interface PutPremiumRepositoryProductsRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          premium repository. If you do not specify a registry, the default public registry is assumed. You can specify only your own account ID.
   *          Cross-account access through a repository policy isn't supported for this operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the premium repository to set the products for.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The full list of Amazon Web Services Marketplace product IDs for the premium repository. This list replaces the
   *          existing list. You can specify from one to five product IDs. Your account must own each
   *          product, and each product must have an Amazon ECR Public Premium delivery option. You can't
   *          specify the same product ID more than once.</p>
   * @public
   */
  marketplaceProducts: string[] | undefined;
}

/**
 * @public
 */
export interface PutPremiumRepositoryProductsResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The premium repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The list of Amazon Web Services Marketplace product IDs that's now set on the premium repository.</p>
   * @public
   */
  marketplaceProducts?: string[] | undefined;
}

/**
 * @public
 */
export interface PutRegistryCatalogDataRequest {
  /**
   * <p>The display name for a public registry. The display name is shown as the repository
   *          author in the Amazon ECR Public Gallery.</p>
   *          <note>
   *             <p>The registry display name is only publicly visible in the Amazon ECR Public Gallery for
   *             verified accounts.</p>
   *          </note>
   * @public
   */
  displayName?: string | undefined;

  /**
   * <p>A description of the public registry. This description is shown in the
   *          Amazon ECR Public Gallery.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The base64-encoded logo image for the public registry. This logo is shown in the
   *          Amazon ECR Public Gallery.</p>
   * @public
   */
  logoImageBlob?: Uint8Array | undefined;
}

/**
 * @public
 */
export interface PutRegistryCatalogDataResponse {
  /**
   * <p>The catalog data for the public registry.</p>
   * @public
   */
  registryCatalogData: RegistryCatalogData | undefined;
}

/**
 * @public
 */
export interface PutRepositoryCatalogDataRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry the repository is in.
   *          If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository to create or update the catalog data for.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>An object containing the catalog data for a repository. This data is publicly visible in
   *          the Amazon ECR Public Gallery.</p>
   * @public
   */
  catalogData: RepositoryCatalogDataInput | undefined;
}

/**
 * @public
 */
export interface PutRepositoryCatalogDataResponse {
  /**
   * <p>The catalog data for the repository.</p>
   * @public
   */
  catalogData?: RepositoryCatalogData | undefined;
}

/**
 * @public
 */
export interface SetImageStatusRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the image.
   *          If you do not specify a registry, the default public registry is assumed. You can specify only your own account ID. Cross-account access
   *          through a repository policy isn't supported for this operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository that contains the image.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the repository. You can set the image status only in a <code>PREMIUM</code>
   *          repository.</p>
   * @public
   */
  repositoryType: RepositoryType | undefined;

  /**
   * <p>The image ID of the image to set the status for. If you specify a tag, the tag is
   *          resolved to the digest of the image that it currently points to, and the status is set on
   *          that image.</p>
   * @public
   */
  imageId: ImageIdentifier | undefined;

  /**
   * <p>The status to set on the image. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACTIVE</code>: Cancels a pending deletion. You can do this only before the
   *                scheduled deletion time.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DEPRECATED</code>: Schedules the image for deletion after the deprecation
   *                period.</p>
   *             </li>
   *          </ul>
   *          <p>After the scheduled deletion time, you can't change the status of the image.</p>
   *          <p>If the image is part of a manifest list, Amazon ECR requires that a manifest list is deleted
   *          before the images that it references. To deprecate an image that a manifest list
   *          references, deprecate the manifest list first, with a scheduled deletion time before the
   *          image's. You can't set a manifest list to <code>ACTIVE</code> while it references
   *          deprecated images. Requests that break these rules fail with
   *          <code>ValidationException</code>.</p>
   * @public
   */
  status: ImageStatus | undefined;

  /**
   * <p>The number of days that Amazon ECR waits before it deletes the deprecated image. You can
   *          specify a value between 90 and 365. This parameter is required when you set
   *             <code>status</code> to <code>DEPRECATED</code>. Don't specify it when you set
   *             <code>status</code> to <code>ACTIVE</code>.</p>
   * @public
   */
  deprecationPeriodDays?: number | undefined;
}

/**
 * @public
 */
export interface SetImageStatusResponse {
  /**
   * <p>The repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The type of the repository.</p>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The image ID of the image that the status was set on.</p>
   * @public
   */
  imageId?: ImageIdentifier | undefined;

  /**
   * <p>The status of the image. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACTIVE</code>: The image isn't scheduled for
   *          deletion.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DEPRECATED</code>: The image is scheduled
   *          for deletion. Entitled buyers can still pull it until it's
   *          deleted.</p>
   *             </li>
   *          </ul>
   * @public
   */
  status?: ImageStatus | undefined;

  /**
   * <p>The date and time that the deprecated image is scheduled for deletion. This is the time
   *          of the <code>SetImageStatus</code> request plus the deprecation period. Amazon ECR deletes the
   *          image within 24 hours after this time. Amazon ECR returns this value only when the image status
   *          is <code>DEPRECATED</code>.</p>
   * @public
   */
  scheduledDeletionAt?: Date | undefined;
}

/**
 * @public
 */
export interface SetPremiumRepositoryPolicyRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          premium repository. If you do not specify a registry, the default public registry is assumed. You can specify only your own account ID.
   *          Cross-account access through a repository policy isn't supported for this operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the premium repository to receive the policy.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The JSON repository policy text to apply to the premium repository. For more
   *          information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policies.html">Amazon ECR repository
   *          policies</a> in the <i>Amazon Elastic Container Registry Public User Guide</i>.</p>
   * @public
   */
  policyText: string | undefined;

  /**
   * <p>If the policy that you want to set on a premium repository policy would prevent you from
   *          setting another policy in the future, you must force the
   *          <code>SetPremiumRepositoryPolicy</code> operation. This prevents accidental premium
   *          repository lockouts.</p>
   * @public
   */
  force?: boolean | undefined;
}

/**
 * @public
 */
export interface SetPremiumRepositoryPolicyResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The premium repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The JSON repository policy text that's applied to the premium repository.</p>
   * @public
   */
  policyText?: string | undefined;
}

/**
 * @public
 */
export interface SetRepositoryPolicyRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the registry that contains the repository.
   *          If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository to receive the policy.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The JSON repository policy text to apply to the repository. For more information, see
   *             <a href="https://docs.aws.amazon.com/AmazonECR/latest/public/public-repository-policies.html">Amazon ECR repository
   *             policies</a> in the <i>Amazon Elastic Container Registry Public User Guide</i>.</p>
   * @public
   */
  policyText: string | undefined;

  /**
   * <p>If the policy that you want to set on a repository policy would prevent you from setting
   *          another policy in the future, you must force the <code>SetRepositoryPolicy</code>
   *          operation. This prevents accidental repository lockouts.</p>
   * @public
   */
  force?: boolean | undefined;
}

/**
 * @public
 */
export interface SetRepositoryPolicyResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The JSON repository policy text that's applied to the repository.</p>
   * @public
   */
  policyText?: string | undefined;
}

/**
 * @public
 */
export interface SetRepositoryStateRequest {
  /**
   * <p>The Amazon Web Services account ID that's associated with the public registry that contains the
   *          repository. If you do not specify a registry, the default public registry is assumed. You can specify only your own account ID.
   *          Cross-account access through a repository policy isn't supported for this operation.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository to set the state for.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the repository. Currently, you can set the state only for a
   *          <code>PREMIUM</code> repository. <code>FREE</code> isn't supported, and the request fails
   *          with <code>InvalidParameterException</code>.</p>
   * @public
   */
  repositoryType: RepositoryType | undefined;

  /**
   * <p>The state to set on the repository. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>AVAILABLE</code>: Entitled buyers can pull from the repository, and it's
   *                listed in the Amazon ECR Public Gallery when at least one of its Amazon Web Services Marketplace products is
   *                public.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>HIDDEN</code>: The repository isn't listed in the Amazon ECR Public Gallery.
   *                Buyers with an active entitlement can still pull from it.</p>
   *             </li>
   *          </ul>
   *          <p>A repository can move from <code>DRAFT</code> to <code>AVAILABLE</code>, and between
   *          <code>AVAILABLE</code> and <code>HIDDEN</code>. It can't return to <code>DRAFT</code>.
   *          Other changes fail with <code>InvalidParameterException</code>. If you specify the current
   *          state, the request succeeds and nothing changes.</p>
   * @public
   */
  state: RepositoryState | undefined;
}

/**
 * @public
 */
export interface SetRepositoryStateResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The type of the repository.</p>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The state of the repository after the update. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>AVAILABLE</code>: Entitled buyers can pull from the repository, and it's
   *                listed in the Amazon ECR Public Gallery when at least one of its Amazon Web Services Marketplace products is
   *                public.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>HIDDEN</code>: The repository isn't listed in the Amazon ECR Public Gallery.
   *                Buyers with an active entitlement can still pull from it.</p>
   *             </li>
   *          </ul>
   * @public
   */
  state?: RepositoryState | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to add tags to. Currently, the supported
   *          resource is an Amazon ECR Public repository.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The tags to add to the resource. A tag is an array of key-value pairs.
   *          Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.</p>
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
   * <p>The Amazon Resource Name (ARN) of the resource to delete tags from. Currently, the supported resource is
   *          an Amazon ECR Public repository.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The keys of the tags to be removed.</p>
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
   * <p>The Amazon Web Services account ID, or registry alias, that's associated with the registry that you're
   *          uploading layer parts to. If you do not specify a registry, the default public registry is assumed.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The name of the repository that you're uploading layer parts to.</p>
   * @public
   */
  repositoryName: string | undefined;

  /**
   * <p>The type of the repository. If you don't specify a type, Amazon ECR uses <code>FREE</code>.
   *          Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>FREE</code>: A free
   *          repository.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PREMIUM</code>: A premium repository
   *          that holds paid content.</p>
   *             </li>
   *          </ul>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The upload ID from a previous <code>InitiateLayerUpload</code> operation to
   *          associate with the layer part upload.</p>
   * @public
   */
  uploadId: string | undefined;

  /**
   * <p>The position of the first byte of the layer part witin the overall image layer.</p>
   * @public
   */
  partFirstByte: number | undefined;

  /**
   * <p>The position of the last byte of the layer part within the overall image layer.</p>
   * @public
   */
  partLastByte: number | undefined;

  /**
   * <p>The base64-encoded layer part payload.</p>
   * @public
   */
  layerPartBlob: Uint8Array | undefined;
}

/**
 * @public
 */
export interface UploadLayerPartResponse {
  /**
   * <p>The registry ID that's associated with the request.</p>
   * @public
   */
  registryId?: string | undefined;

  /**
   * <p>The repository name that's associated with the request.</p>
   * @public
   */
  repositoryName?: string | undefined;

  /**
   * <p>The type of the repository.</p>
   * @public
   */
  repositoryType?: RepositoryType | undefined;

  /**
   * <p>The upload ID that's associated with the request.</p>
   * @public
   */
  uploadId?: string | undefined;

  /**
   * <p>The integer value of the last byte that's received in the request.</p>
   * @public
   */
  lastByteReceived?: number | undefined;
}
