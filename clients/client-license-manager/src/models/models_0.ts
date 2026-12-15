// smithy-typescript generated code
import type {
  ActivationOverrideBehavior,
  AllowedOperation,
  CheckoutType,
  DigitalSignatureMethod,
  EntitlementDataUnit,
  EntitlementUnit,
  GrantStatus,
  GrantType,
  InventoryFilterCondition,
  LicenseAssetGroupStatus,
  LicenseConfigurationStatus,
  LicenseConversionTaskStatus,
  LicenseCountingType,
  LicenseDeletionStatus,
  LicenseStatus,
  ProductCodeType,
  ReceivedStatus,
  RenewType,
  ReportFrequencyType,
  ReportType,
  ResourceType,
  TokenType,
} from "./enums";

/**
 * @public
 */
export interface AcceptGrantRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the grant.</p>
   * @public
   */
  GrantArn: string | undefined;
}

/**
 * @public
 */
export interface AcceptGrantResponse {
  /**
   * <p>Grant ARN.</p>
   * @public
   */
  GrantArn?: string | undefined;

  /**
   * <p>Grant status.</p>
   * @public
   */
  Status?: GrantStatus | undefined;

  /**
   * <p>Grant version.</p>
   * @public
   */
  Version?: string | undefined;
}

/**
 * <p>Matching rule statement.</p>
 * @public
 */
export interface MatchingRuleStatement {
  /**
   * <p>Key to match.</p>
   *          <p>The following keys and are supported when the RuleStatement type
   *          is <code>Instance</code>:
   *       </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Platform</code> - The name of the platform.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>EC2BillingProduct</code> - The billing product code.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *                Possible values are: <code>windows-server-enterprise</code> |
   *                <code>windows-byol</code> |
   *                <code>rhel</code> |
   *                <code>rhel-byol</code> |
   *                <code>rhel-high-availability</code> |
   *                <code>ubuntu-pro</code> |
   *                <code>suse-linux</code> |
   *                <code>sql-server-standard</code> |
   *                <code>sql-server-enterprise</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>MarketPlaceProductCode</code> - The Marketplace product code.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AMIId</code> - The ID of the AMI.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>InstanceType</code> - The instance type.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>InstanceId</code> - The ID of the instance.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>HostId</code> - The ID of the host.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AccountId</code> - The ID of the account.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *          </ul>
   *          <p>The following keys and are supported when the RuleStatement type
   *          is <code>License</code>:
   *       </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>LicenseArn</code> - The ARN of a Managed Entitlement License.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ProductSKU</code> - The productSKU of the license.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Issuer</code> - The issuer of the license.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Beneficiary</code> - The beneficiary of the license.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>LicenseStatus</code> - The status of the license.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>HomeRegion</code> - The home region of the license.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *          </ul>
   *          <p>The following keys and are supported when the RuleStatement type
   *          is <code>License Configuration</code>:
   *       </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>LicenseConfigurationArn</code> - The ARN of a self-managed license configuration.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AccountId</code> - The account of the license configuration.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *             </p>
   *             </li>
   *          </ul>
   * @public
   */
  KeyToMatch: string | undefined;

  /**
   * <p>Constraint.</p>
   * @public
   */
  Constraint: string | undefined;

  /**
   * <p>Value to match.</p>
   * @public
   */
  ValueToMatch: string[] | undefined;
}

/**
 * <p>Rule statement that uses a script to evaluate license asset conditions.</p>
 * @public
 */
export interface ScriptRuleStatement {
  /**
   * <p>Key name to match against in the script rule evaluation.</p>
   * @public
   */
  KeyToMatch: string | undefined;

  /**
   * <p>Script code used to evaluate the rule condition.</p>
   * @public
   */
  Script: string | undefined;
}

/**
 * <p>AND rule statement.</p>
 * @public
 */
export interface AndRuleStatement {
  /**
   * <p>Matching rule statements.</p>
   * @public
   */
  MatchingRuleStatements?: MatchingRuleStatement[] | undefined;

  /**
   * <p>Script rule statements.</p>
   * @public
   */
  ScriptRuleStatements?: ScriptRuleStatement[] | undefined;
}

/**
 * <p>Asset.</p>
 * @public
 */
export interface Asset {
  /**
   * <p>Amazon Resource Name (ARN) of the asset.</p>
   * @public
   */
  AssetArn?: string | undefined;

  /**
   * <p>Latest asset discovery time.</p>
   * @public
   */
  LatestAssetDiscoveryTime?: Date | undefined;
}

/**
 * <p>Describes automated discovery.</p>
 * @public
 */
export interface AutomatedDiscoveryInformation {
  /**
   * <p>Time that automated discovery last ran.</p>
   * @public
   */
  LastRunTime?: Date | undefined;
}

/**
 * @public
 */
export interface CheckInLicenseRequest {
  /**
   * <p>License consumption token.</p>
   * @public
   */
  LicenseConsumptionToken: string | undefined;

  /**
   * <p>License beneficiary.</p>
   * @public
   */
  Beneficiary?: string | undefined;
}

/**
 * @public
 */
export interface CheckInLicenseResponse {}

/**
 * <p>Describes key/value pairs.</p>
 * @public
 */
export interface Metadata {
  /**
   * <p>The key name.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The value.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * <p>Data associated with an entitlement resource.</p>
 * @public
 */
export interface EntitlementData {
  /**
   * <p>Entitlement data name.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>Entitlement data value.</p>
   * @public
   */
  Value?: string | undefined;

  /**
   * <p>Entitlement data unit.</p>
   * @public
   */
  Unit: EntitlementDataUnit | undefined;
}

/**
 * @public
 */
export interface CheckoutBorrowLicenseRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license. The license must use the borrow consumption configuration.</p>
   * @public
   */
  LicenseArn: string | undefined;

  /**
   * <p>License entitlements. Partial checkouts are not supported.</p>
   * @public
   */
  Entitlements: EntitlementData[] | undefined;

  /**
   * <p>Digital signature method. The possible value is JSON Web Signature (JWS) algorithm PS384.
   *          For more information, see <a href="https://tools.ietf.org/html/rfc7518#section-3.5">RFC 7518 Digital Signature with RSASSA-PSS</a>.</p>
   * @public
   */
  DigitalSignatureMethod: DigitalSignatureMethod | undefined;

  /**
   * <p>Node ID.</p>
   * @public
   */
  NodeId?: string | undefined;

  /**
   * <p>Information about constraints.</p>
   * @public
   */
  CheckoutMetadata?: Metadata[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;
}

/**
 * @public
 */
export interface CheckoutBorrowLicenseResponse {
  /**
   * <p>Amazon Resource Name (ARN) of the license.</p>
   * @public
   */
  LicenseArn?: string | undefined;

  /**
   * <p>License consumption token.</p>
   * @public
   */
  LicenseConsumptionToken?: string | undefined;

  /**
   * <p>Allowed license entitlements.</p>
   * @public
   */
  EntitlementsAllowed?: EntitlementData[] | undefined;

  /**
   * <p>Node ID.</p>
   * @public
   */
  NodeId?: string | undefined;

  /**
   * <p>Signed token.</p>
   * @public
   */
  SignedToken?: string | undefined;

  /**
   * <p>Date and time at which the license checkout is issued.</p>
   * @public
   */
  IssuedAt?: string | undefined;

  /**
   * <p>Date and time at which the license checkout expires.</p>
   * @public
   */
  Expiration?: string | undefined;

  /**
   * <p>Information about constraints.</p>
   * @public
   */
  CheckoutMetadata?: Metadata[] | undefined;
}

/**
 * @public
 */
export interface CheckoutLicenseRequest {
  /**
   * <p>Product SKU.</p>
   * @public
   */
  ProductSKU: string | undefined;

  /**
   * <p>Checkout type.</p>
   * @public
   */
  CheckoutType: CheckoutType | undefined;

  /**
   * <p>Key fingerprint identifying the license.</p>
   * @public
   */
  KeyFingerprint: string | undefined;

  /**
   * <p>License entitlements.</p>
   * @public
   */
  Entitlements: EntitlementData[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;

  /**
   * <p>License beneficiary.</p>
   * @public
   */
  Beneficiary?: string | undefined;

  /**
   * <p>Node ID.</p>
   * @public
   */
  NodeId?: string | undefined;
}

/**
 * @public
 */
export interface CheckoutLicenseResponse {
  /**
   * <p>Checkout type.</p>
   * @public
   */
  CheckoutType?: CheckoutType | undefined;

  /**
   * <p>License consumption token.</p>
   * @public
   */
  LicenseConsumptionToken?: string | undefined;

  /**
   * <p>Allowed license entitlements.</p>
   * @public
   */
  EntitlementsAllowed?: EntitlementData[] | undefined;

  /**
   * <p>Signed token.</p>
   * @public
   */
  SignedToken?: string | undefined;

  /**
   * <p>Node ID.</p>
   * @public
   */
  NodeId?: string | undefined;

  /**
   * <p>Date and time at which the license checkout is issued.</p>
   * @public
   */
  IssuedAt?: string | undefined;

  /**
   * <p>Date and time at which the license checkout expires.</p>
   * @public
   */
  Expiration?: string | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the checkout license.</p>
   * @public
   */
  LicenseArn?: string | undefined;
}

/**
 * <p>The options you can specify when you create a grant or a new version of a grant, such as
 *          activation override behavior. For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager
 *             </a> in the <i>
 *                License Manager User Guide</i>.</p>
 * @public
 */
export interface Options {
  /**
   * <p>An activation option for your grant that determines the behavior of activating a grant.
   *          Activation options can only be used with granted licenses sourced from the Amazon Web Services Marketplace. Additionally, the operation must activate the grant. For the
   *             <code>CreateGrantVersion</code> operation, specify <code>ACTIVE</code> for the
   *             <code>Status</code> parameter. For the <code>CreateGrant</code> operation, specify
   *             <code>ACTIVE</code> for the <code>DesiredStatus</code> option.</p>
   *          <ul>
   *             <li>
   *                <p>As a license administrator, you can optionally specify an
   *                   <code>ActivationOverrideBehavior</code> when activating a grant.</p>
   *             </li>
   *             <li>
   *                <p>As a grantor, you can optionally specify an
   *                   <code>ActivationOverrideBehavior</code> when you activate a grant for a grantee
   *                account in your organization.</p>
   *             </li>
   *             <li>
   *                <p>As a grantee, if the grantor creating the distributed grant doesn’t specify an
   *                   <code>ActivationOverrideBehavior</code>, you can optionally specify one when you
   *                are activating the grant.</p>
   *             </li>
   *          </ul>
   *          <dl>
   *             <dt>DISTRIBUTED_GRANTS_ONLY</dt>
   *             <dd>
   *                <p>Use this value to activate a grant without replacing any member account’s
   *                   active grants for the same product.</p>
   *             </dd>
   *             <dt>ALL_GRANTS_PERMITTED_BY_ISSUER</dt>
   *             <dd>
   *                <p>Use this value to activate a grant and disable other active grants in any
   *                   member accounts for the same product. This action will also replace their
   *                   previously activated grants with this activated grant.</p>
   *             </dd>
   *          </dl>
   * @public
   */
  ActivationOverrideBehavior?: ActivationOverrideBehavior | undefined;

  /**
   * <p>The status of the grant after License Manager creates it. The only supported value is
   *             <code>ACTIVE</code>. Specify <code>ACTIVE</code> to create and activate the grant in one
   *          request.</p>
   *          <p>You can specify this option only for the <code>CreateGrant</code> operation, and only
   *          when the grant principal is an organization or an organizational unit (OU). To change the
   *          status of an existing grant, use the <code>Status</code> parameter of the
   *             <code>CreateGrantVersion</code> operation.</p>
   * @public
   */
  DesiredStatus?: GrantStatus | undefined;
}

/**
 * <p>Details about the tags for a resource. For more information about tagging support in
 *          License Manager, see the <a href="https://docs.aws.amazon.com/license-manager/latest/APIReference/API_TagResource.html">TagResource</a> operation.</p>
 * @public
 */
export interface Tag {
  /**
   * <p>The tag key.</p>
   * @public
   */
  Key?: string | undefined;

  /**
   * <p>The tag value.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * @public
 */
export interface CreateGrantRequest {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;

  /**
   * <p>Grant name.</p>
   * @public
   */
  GrantName: string | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the license.</p>
   * @public
   */
  LicenseArn: string | undefined;

  /**
   * <p>The grant principals. You can specify one of the following as an Amazon Resource Name
   *          (ARN):</p>
   *          <ul>
   *             <li>
   *                <p>An Amazon Web Services account, which includes only the account specified.</p>
   *             </li>
   *          </ul>
   *          <ul>
   *             <li>
   *                <p>An organizational unit (OU), which includes all accounts in the OU.</p>
   *             </li>
   *          </ul>
   *          <ul>
   *             <li>
   *                <p>An organization, which will include all accounts across your organization.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Principals: string[] | undefined;

  /**
   * <p>Home Region of the grant.</p>
   * @public
   */
  HomeRegion: string | undefined;

  /**
   * <p>Allowed operations for the grant.</p>
   * @public
   */
  AllowedOperations: AllowedOperation[] | undefined;

  /**
   * <p>Tags to add to the grant. For more information about tagging support in
   *          License Manager, see the <a href="https://docs.aws.amazon.com/license-manager/latest/APIReference/API_TagResource.html">TagResource</a> operation.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The type of grant to create. For more information about each type, see the preceding
   *          description of this operation. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>BuyerGrant</code> - The default grant type if you don't specify a value.
   *                Conveys the entitlement to use the license.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DelegateGrant</code> - Gives the grantee read-only visibility into the
   *                licenses and grants that you have distributed to buyers, with no entitlement to use
   *                them.</p>
   *             </li>
   *          </ul>
   * @public
   */
  GrantType?: GrantType | undefined;

  /**
   * <p>The options for the grant: the status to set after creation, and how activating the
   *          grant affects other active grants for the same product.</p>
   * @public
   */
  Options?: Options | undefined;
}

/**
 * @public
 */
export interface CreateGrantResponse {
  /**
   * <p>Grant ARN.</p>
   * @public
   */
  GrantArn?: string | undefined;

  /**
   * <p>Grant status.</p>
   * @public
   */
  Status?: GrantStatus | undefined;

  /**
   * <p>Grant version.</p>
   * @public
   */
  Version?: string | undefined;
}

/**
 * @public
 */
export interface CreateGrantVersionRequest {
  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the grant.</p>
   * @public
   */
  GrantArn: string | undefined;

  /**
   * <p>Grant name.</p>
   * @public
   */
  GrantName?: string | undefined;

  /**
   * <p>Allowed operations for the grant.</p>
   * @public
   */
  AllowedOperations?: AllowedOperation[] | undefined;

  /**
   * <p>Grant status.</p>
   * @public
   */
  Status?: GrantStatus | undefined;

  /**
   * <p>Grant status reason.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>Current version of the grant.</p>
   * @public
   */
  SourceVersion?: string | undefined;

  /**
   * <p>The options specified for the grant.</p>
   * @public
   */
  Options?: Options | undefined;
}

/**
 * @public
 */
export interface CreateGrantVersionResponse {
  /**
   * <p>Grant ARN.</p>
   * @public
   */
  GrantArn?: string | undefined;

  /**
   * <p>Grant status.</p>
   * @public
   */
  Status?: GrantStatus | undefined;

  /**
   * <p>New version of the grant.</p>
   * @public
   */
  Version?: string | undefined;
}

/**
 * <p>Details about a borrow configuration.</p>
 * @public
 */
export interface BorrowConfiguration {
  /**
   * <p>Indicates whether early check-ins are allowed.</p>
   * @public
   */
  AllowEarlyCheckIn: boolean | undefined;

  /**
   * <p>Maximum time for the borrow configuration, in minutes.</p>
   * @public
   */
  MaxTimeToLiveInMinutes: number | undefined;
}

/**
 * <p>Details about a provisional configuration.</p>
 * @public
 */
export interface ProvisionalConfiguration {
  /**
   * <p>Maximum time for the provisional configuration, in minutes.</p>
   * @public
   */
  MaxTimeToLiveInMinutes: number | undefined;
}

/**
 * <p>Details about a consumption configuration.</p>
 * @public
 */
export interface ConsumptionConfiguration {
  /**
   * <p>Renewal frequency.</p>
   * @public
   */
  RenewType?: RenewType | undefined;

  /**
   * <p>Details about a provisional configuration.</p>
   * @public
   */
  ProvisionalConfiguration?: ProvisionalConfiguration | undefined;

  /**
   * <p>Details about a borrow configuration.</p>
   * @public
   */
  BorrowConfiguration?: BorrowConfiguration | undefined;
}

/**
 * <p>Describes a resource entitled for use with a license.</p>
 * @public
 */
export interface Entitlement {
  /**
   * <p>Entitlement name.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>Entitlement resource. Use only if the unit is None.</p>
   * @public
   */
  Value?: string | undefined;

  /**
   * <p>Maximum entitlement count. Use if the unit is not None.</p>
   * @public
   */
  MaxCount?: number | undefined;

  /**
   * <p>Indicates whether overages are allowed.</p>
   * @public
   */
  Overage?: boolean | undefined;

  /**
   * <p>Entitlement unit.</p>
   * @public
   */
  Unit: EntitlementUnit | undefined;

  /**
   * <p>Indicates whether check-ins are allowed.</p>
   * @public
   */
  AllowCheckIn?: boolean | undefined;
}

/**
 * <p>Details about the issuer of a license.</p>
 * @public
 */
export interface Issuer {
  /**
   * <p>Issuer name.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>Asymmetric KMS key from Key Management Service. The KMS key must have a key usage of sign and verify,
   *          and support the RSASSA-PSS SHA-256 signing algorithm.</p>
   * @public
   */
  SignKey?: string | undefined;
}

/**
 * <p>Describes a time range, in ISO8601-UTC format.</p>
 * @public
 */
export interface DatetimeRange {
  /**
   * <p>Start of the time range.</p>
   * @public
   */
  Begin: string | undefined;

  /**
   * <p>End of the time range.</p>
   * @public
   */
  End?: string | undefined;
}

/**
 * @public
 */
export interface CreateLicenseRequest {
  /**
   * <p>License name.</p>
   * @public
   */
  LicenseName: string | undefined;

  /**
   * <p>Product name.</p>
   * @public
   */
  ProductName: string | undefined;

  /**
   * <p>Product SKU.</p>
   * @public
   */
  ProductSKU: string | undefined;

  /**
   * <p>License issuer.</p>
   * @public
   */
  Issuer: Issuer | undefined;

  /**
   * <p>Home Region for the license.</p>
   * @public
   */
  HomeRegion: string | undefined;

  /**
   * <p>Date and time range during which the license is valid, in ISO8601-UTC format.</p>
   * @public
   */
  Validity: DatetimeRange | undefined;

  /**
   * <p>License entitlements.</p>
   * @public
   */
  Entitlements: Entitlement[] | undefined;

  /**
   * <p>License beneficiary.</p>
   * @public
   */
  Beneficiary: string | undefined;

  /**
   * <p>Configuration for consumption of the license. Choose a provisional configuration for workloads
   *           running with continuous connectivity. Choose a borrow configuration for workloads with offline
   *           usage.</p>
   * @public
   */
  ConsumptionConfiguration: ConsumptionConfiguration | undefined;

  /**
   * <p>Information about the license.</p>
   * @public
   */
  LicenseMetadata?: Metadata[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;

  /**
   * <p>Tags to add to the license. For more information about tagging support in
   *          License Manager, see the <a href="https://docs.aws.amazon.com/license-manager/latest/APIReference/API_TagResource.html">TagResource</a> operation.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateLicenseResponse {
  /**
   * <p>Amazon Resource Name (ARN) of the license.</p>
   * @public
   */
  LicenseArn?: string | undefined;

  /**
   * <p>License status.</p>
   * @public
   */
  Status?: LicenseStatus | undefined;

  /**
   * <p>License version.</p>
   * @public
   */
  Version?: string | undefined;
}

/**
 * <p>License asset group configuration.</p>
 * @public
 */
export interface LicenseAssetGroupConfiguration {
  /**
   * <p>License Asset Group Configuration Usage dimension.</p>
   * @public
   */
  UsageDimension?: string | undefined;
}

/**
 * <p>License asset group property.</p>
 * @public
 */
export interface LicenseAssetGroupProperty {
  /**
   * <p>Property key.</p>
   * @public
   */
  Key: string | undefined;

  /**
   * <p>Property value.</p>
   * @public
   */
  Value: string | undefined;
}

/**
 * @public
 */
export interface CreateLicenseAssetGroupRequest {
  /**
   * <p>License asset group name.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>License asset group description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>License asset group configurations.</p>
   * @public
   */
  LicenseAssetGroupConfigurations: LicenseAssetGroupConfiguration[] | undefined;

  /**
   * <p>ARNs of associated license asset rulesets.</p>
   * @public
   */
  AssociatedLicenseAssetRulesetARNs: string[] | undefined;

  /**
   * <p>License asset group properties.</p>
   * @public
   */
  Properties?: LicenseAssetGroupProperty[] | undefined;

  /**
   * <p>Tags to add to the license asset group.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;
}

/**
 * @public
 */
export interface CreateLicenseAssetGroupResponse {
  /**
   * <p>Amazon Resource Name (ARN) of the license asset group.</p>
   * @public
   */
  LicenseAssetGroupArn: string | undefined;

  /**
   * <p>License asset group status.</p>
   * @public
   */
  Status: string | undefined;
}

/**
 * <p>OR rule statement.</p>
 * @public
 */
export interface OrRuleStatement {
  /**
   * <p>Matching rule statements.</p>
   * @public
   */
  MatchingRuleStatements?: MatchingRuleStatement[] | undefined;

  /**
   * <p>Script rule statements.</p>
   * @public
   */
  ScriptRuleStatements?: ScriptRuleStatement[] | undefined;
}

/**
 * <p>Instance rule statement.</p>
 * @public
 */
export interface InstanceRuleStatement {
  /**
   * <p>AND rule statement.</p>
   * @public
   */
  AndRuleStatement?: AndRuleStatement | undefined;

  /**
   * <p>OR rule statement.</p>
   * @public
   */
  OrRuleStatement?: OrRuleStatement | undefined;

  /**
   * <p>Matching rule statement.</p>
   * @public
   */
  MatchingRuleStatement?: MatchingRuleStatement | undefined;

  /**
   * <p>Script rule statement.</p>
   * @public
   */
  ScriptRuleStatement?: ScriptRuleStatement | undefined;
}

/**
 * <p>License configuration rule statement.</p>
 * @public
 */
export interface LicenseConfigurationRuleStatement {
  /**
   * <p>AND rule statement.</p>
   * @public
   */
  AndRuleStatement?: AndRuleStatement | undefined;

  /**
   * <p>OR rule statement.</p>
   * @public
   */
  OrRuleStatement?: OrRuleStatement | undefined;

  /**
   * <p>Matching rule statement.</p>
   * @public
   */
  MatchingRuleStatement?: MatchingRuleStatement | undefined;
}

/**
 * <p>License rule statement.</p>
 * @public
 */
export interface LicenseRuleStatement {
  /**
   * <p>AND rule statement.</p>
   * @public
   */
  AndRuleStatement?: AndRuleStatement | undefined;

  /**
   * <p>OR rule statement.</p>
   * @public
   */
  OrRuleStatement?: OrRuleStatement | undefined;

  /**
   * <p>Matching rule statement.</p>
   * @public
   */
  MatchingRuleStatement?: MatchingRuleStatement | undefined;
}

/**
 * <p>Rule statement.</p>
 * @public
 */
export interface RuleStatement {
  /**
   * <p>License configuration rule statement.</p>
   * @public
   */
  LicenseConfigurationRuleStatement?: LicenseConfigurationRuleStatement | undefined;

  /**
   * <p>License rule statement.</p>
   * @public
   */
  LicenseRuleStatement?: LicenseRuleStatement | undefined;

  /**
   * <p>Instance rule statement.</p>
   * @public
   */
  InstanceRuleStatement?: InstanceRuleStatement | undefined;
}

/**
 * <p>License asset rule.</p>
 * @public
 */
export interface LicenseAssetRule {
  /**
   * <p>Rule statement.</p>
   * @public
   */
  RuleStatement: RuleStatement | undefined;
}

/**
 * @public
 */
export interface CreateLicenseAssetRulesetRequest {
  /**
   * <p>License asset ruleset name.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>License asset ruleset description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>License asset rules.</p>
   * @public
   */
  Rules: LicenseAssetRule[] | undefined;

  /**
   * <p>Tags to add to the license asset ruleset.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;
}

/**
 * @public
 */
export interface CreateLicenseAssetRulesetResponse {
  /**
   * <p>Amazon Resource Name (ARN) of the license asset ruleset.</p>
   * @public
   */
  LicenseAssetRulesetArn: string | undefined;
}

/**
 * <p>Describes product information filters.</p>
 * @public
 */
export interface ProductInformationFilter {
  /**
   * <p>Filter name.</p>
   * @public
   */
  ProductInformationFilterName: string | undefined;

  /**
   * <p>Filter value.</p>
   * @public
   */
  ProductInformationFilterValue?: string[] | undefined;

  /**
   * <p>Logical operator.</p>
   * @public
   */
  ProductInformationFilterComparator: string | undefined;
}

/**
 * <p>Describes product information for a license configuration.</p>
 * @public
 */
export interface ProductInformation {
  /**
   * <p>Resource type. The possible values are <code>SSM_MANAGED</code> | <code>RDS</code>.</p>
   * @public
   */
  ResourceType: string | undefined;

  /**
   * <p>A Product information filter consists of a <code>ProductInformationFilterComparator</code> which is a logical operator, a <code>ProductInformationFilterName</code> which specifies the type of filter being declared, and a <code>ProductInformationFilterValue</code> that specifies the value to filter on. </p>
   *          <p>Accepted values for <code>ProductInformationFilterName</code> are listed here along with descriptions and valid options for <code>ProductInformationFilterComparator</code>. </p>
   *          <p>The following filters and are supported when the resource type
   *          is <code>SSM_MANAGED</code>:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Application Name</code> - The name of the application.
   *                Logical operator is <code>EQUALS</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Application Publisher</code> - The publisher of the application.
   *                Logical operator is <code>EQUALS</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Application Version</code> - The version of the application.
   *                Logical operator is <code>EQUALS</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Platform Name</code> - The name of the platform.
   *                Logical operator is <code>EQUALS</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Platform Type</code> - The platform type.
   *                Logical operator is <code>EQUALS</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Tag:key</code> - The key of a tag attached to an Amazon Web Services resource you wish to exclude from automated discovery. Logical operator is <code>NOT_EQUALS</code>.  The key for your tag must be appended to <code>Tag:</code> following the example: <code>Tag:name-of-your-key</code>. <code>ProductInformationFilterValue</code> is optional if you are not using values for the key.
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AccountId</code> - The 12-digit ID of an Amazon Web Services account you wish to exclude from automated discovery.
   *                Logical operator is <code>NOT_EQUALS</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>License Included</code> - The type of license included.
   *                Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>.
   *                Possible values are: <code>sql-server-enterprise</code> |
   *                <code>sql-server-standard</code> |
   *                <code>sql-server-web</code> |
   *                <code>windows-server-datacenter</code>.</p>
   *             </li>
   *          </ul>
   *          <p>The following filters and logical operators are supported when the resource type
   *          is <code>RDS</code>:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Engine Edition</code> - The edition of the database engine.
   *                Logical operator is <code>EQUALS</code>.
   *                Possible values are: <code>oracle-ee</code> | <code>oracle-se</code> | <code>oracle-se1</code> | <code>oracle-se2</code>
   *             	| <code>db2-se</code> | <code>db2-ae</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>License Pack</code> - The license pack.
   *                Logical operator is <code>EQUALS</code>.
   *                Possible values are: <code>data guard</code> |
   *                <code>diagnostic pack sqlt</code> |
   *                <code>tuning pack sqlt</code> |
   *                <code>ols</code> |
   *                <code>olap</code>.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ProductInformationFilterList: ProductInformationFilter[] | undefined;
}

/**
 * @public
 */
export interface CreateLicenseConfigurationRequest {
  /**
   * <p>Name of the license configuration.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>Description of the license configuration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Dimension used to track the license inventory.</p>
   * @public
   */
  LicenseCountingType: LicenseCountingType | undefined;

  /**
   * <p>Number of licenses managed by the license configuration.</p>
   * @public
   */
  LicenseCount?: number | undefined;

  /**
   * <p>Indicates whether hard or soft license enforcement is used. Exceeding a hard limit
   *          blocks the launch of new instances.</p>
   * @public
   */
  LicenseCountHardLimit?: boolean | undefined;

  /**
   * <p>License rules. The syntax is #name=value (for example, #allowedTenancy=EC2-DedicatedHost). The available rules
   *          vary by dimension, as follows.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Cores</code> dimension: <code>allowedTenancy</code> |
   *                <code>licenseAffinityToHost</code> |
   *                <code>maximumCores</code> | <code>minimumCores</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Instances</code> dimension: <code>allowedTenancy</code> |
   *                <code>maximumVcpus</code> | <code>minimumVcpus</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Sockets</code> dimension: <code>allowedTenancy</code> |
   *                <code>licenseAffinityToHost</code> |
   *                <code>maximumSockets</code> | <code>minimumSockets</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>vCPUs</code> dimension: <code>allowedTenancy</code> |
   *                <code>honorVcpuOptimization</code> |
   *                <code>maximumVcpus</code> | <code>minimumVcpus</code>
   *                </p>
   *             </li>
   *          </ul>
   *          <p>The unit for <code>licenseAffinityToHost</code> is days and the range is 1 to 180. The possible
   *          values for <code>allowedTenancy</code> are <code>EC2-Default</code>, <code>EC2-DedicatedHost</code>, and
   *          <code>EC2-DedicatedInstance</code>. The possible values for <code>honorVcpuOptimization</code> are
   *          <code>True</code> and <code>False</code>.</p>
   * @public
   */
  LicenseRules?: string[] | undefined;

  /**
   * <p>Tags to add to the license configuration.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>When true, disassociates a resource when software is uninstalled.</p>
   * @public
   */
  DisassociateWhenNotFound?: boolean | undefined;

  /**
   * <p>Product information.</p>
   * @public
   */
  ProductInformationList?: ProductInformation[] | undefined;

  /**
   * <p>License configuration expiry.</p>
   * @public
   */
  LicenseExpiry?: number | undefined;
}

/**
 * @public
 */
export interface CreateLicenseConfigurationResponse {
  /**
   * <p>Amazon Resource Name (ARN) of the license configuration.</p>
   * @public
   */
  LicenseConfigurationArn?: string | undefined;
}

/**
 * <p>A list item that contains a product code.</p>
 * @public
 */
export interface ProductCodeListItem {
  /**
   * <p>The product code ID</p>
   * @public
   */
  ProductCodeId: string | undefined;

  /**
   * <p>The product code type</p>
   * @public
   */
  ProductCodeType: ProductCodeType | undefined;
}

/**
 * <p>Information about a license type conversion task.</p>
 * @public
 */
export interface LicenseConversionContext {
  /**
   * <p>The Usage operation value that corresponds to the license type you are converting your resource from.  For more information about which platforms correspond to which usage operation values see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-info-fields.html#billing-info">Sample data: usage operation by platform
   *       </a>
   *          </p>
   * @public
   */
  UsageOperation?: string | undefined;

  /**
   * <p>Product codes referred to in the license conversion process.</p>
   * @public
   */
  ProductCodes?: ProductCodeListItem[] | undefined;
}

/**
 * @public
 */
export interface CreateLicenseConversionTaskForResourceRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the resource you are converting the license type for.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>Information that identifies the license type you are converting from.
   *
   *          For the structure of the source license, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/conversion-procedures.html#conversion-cli">Convert a license type using the CLI
   *             </a> in the <i>
   *                License Manager User Guide</i>.</p>
   * @public
   */
  SourceLicenseContext: LicenseConversionContext | undefined;

  /**
   * <p>Information that identifies the license type you are converting to. For the structure of the destination license, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/conversion-procedures.html#conversion-cli">Convert a license type using the CLI
   *             </a> in the <i>
   *                License Manager User Guide</i>.</p>
   * @public
   */
  DestinationLicenseContext: LicenseConversionContext | undefined;
}

/**
 * @public
 */
export interface CreateLicenseConversionTaskForResourceResponse {
  /**
   * <p>The ID of the created license type conversion task.</p>
   * @public
   */
  LicenseConversionTaskId?: string | undefined;
}

/**
 * <p>Details of the license configuration that this generator reports on.</p>
 * @public
 */
export interface ReportContext {
  /**
   * <p>Amazon Resource Name (ARN) of the license configuration that this generator reports on.</p>
   * @public
   */
  licenseConfigurationArns?: string[] | undefined;

  /**
   * <p>Amazon Resource Names (ARNs) of the license asset groups to include in the report.</p>
   * @public
   */
  licenseAssetGroupArns?: string[] | undefined;

  /**
   * <p>Start date for the report data collection period.</p>
   * @public
   */
  reportStartDate?: Date | undefined;

  /**
   * <p>End date for the report data collection period.</p>
   * @public
   */
  reportEndDate?: Date | undefined;
}

/**
 * <p>Details about how frequently reports are generated.</p>
 * @public
 */
export interface ReportFrequency {
  /**
   * <p>Number of times within the frequency period that a report is generated.
   *          The only supported value is <code>1</code>.</p>
   * @public
   */
  value?: number | undefined;

  /**
   * <p>Time period between each report. The period can be daily, weekly, or monthly.</p>
   * @public
   */
  period?: ReportFrequencyType | undefined;
}

/**
 * @public
 */
export interface CreateLicenseManagerReportGeneratorRequest {
  /**
   * <p>Name of the report generator.</p>
   * @public
   */
  ReportGeneratorName: string | undefined;

  /**
   * <p>Type of reports to generate. The following report types an be generated:</p>
   *          <ul>
   *             <li>
   *                <p>License configuration report - Reports the number and details of consumed licenses for a license configuration.</p>
   *             </li>
   *             <li>
   *                <p>Resource report - Reports the tracked licenses and resource consumption for a license configuration.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Type: ReportType[] | undefined;

  /**
   * <p>Defines the type of license configuration the report generator tracks.</p>
   * @public
   */
  ReportContext: ReportContext | undefined;

  /**
   * <p>Frequency by which reports are generated.  Reports can be generated daily, monthly, or weekly.</p>
   * @public
   */
  ReportFrequency: ReportFrequency | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;

  /**
   * <p>Description of the report generator.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Tags to add to the report generator.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateLicenseManagerReportGeneratorResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the new report generator.</p>
   * @public
   */
  LicenseManagerReportGeneratorArn?: string | undefined;
}

/**
 * @public
 */
export interface CreateLicenseVersionRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license.</p>
   * @public
   */
  LicenseArn: string | undefined;

  /**
   * <p>License name.</p>
   * @public
   */
  LicenseName: string | undefined;

  /**
   * <p>Product name.</p>
   * @public
   */
  ProductName: string | undefined;

  /**
   * <p>License issuer.</p>
   * @public
   */
  Issuer: Issuer | undefined;

  /**
   * <p>Home Region of the license.</p>
   * @public
   */
  HomeRegion: string | undefined;

  /**
   * <p>Date and time range during which the license is valid, in ISO8601-UTC format.</p>
   * @public
   */
  Validity: DatetimeRange | undefined;

  /**
   * <p>Information about the license.</p>
   * @public
   */
  LicenseMetadata?: Metadata[] | undefined;

  /**
   * <p>License entitlements.</p>
   * @public
   */
  Entitlements: Entitlement[] | undefined;

  /**
   * <p>Configuration for consumption of the license. Choose a provisional configuration for workloads
   *          running with continuous connectivity. Choose a borrow configuration for workloads with offline
   *          usage.</p>
   * @public
   */
  ConsumptionConfiguration: ConsumptionConfiguration | undefined;

  /**
   * <p>License status.</p>
   * @public
   */
  Status: LicenseStatus | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;

  /**
   * <p>Current version of the license.</p>
   * @public
   */
  SourceVersion?: string | undefined;

  /**
   * <p>Specifies whether to reset the license usage for the new license version. If you don't specify a value, the license usage is not reset.</p>
   * @public
   */
  ResetUsage?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateLicenseVersionResponse {
  /**
   * <p>License ARN.</p>
   * @public
   */
  LicenseArn?: string | undefined;

  /**
   * <p>New version of the license.</p>
   * @public
   */
  Version?: string | undefined;

  /**
   * <p>License status.</p>
   * @public
   */
  Status?: LicenseStatus | undefined;
}

/**
 * @public
 */
export interface CreateTokenRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license. The ARN is mapped to the aud claim of the
   *           JWT token.</p>
   * @public
   */
  LicenseArn: string | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the IAM roles to embed in the token.
   *          License Manager does not check whether the roles are in use.</p>
   * @public
   */
  RoleArns?: string[] | undefined;

  /**
   * <p>Token expiration, in days, counted from token creation. The default is 365 days.</p>
   * @public
   */
  ExpirationInDays?: number | undefined;

  /**
   * <p>Data specified by the caller to be included in the JWT token. The data is mapped
   *           to the amr claim of the JWT token.</p>
   * @public
   */
  TokenProperties?: string[] | undefined;

  /**
   * <p>Idempotency token, valid for 10 minutes.</p>
   * @public
   */
  ClientToken: string | undefined;
}

/**
 * @public
 */
export interface CreateTokenResponse {
  /**
   * <p>Token ID.</p>
   * @public
   */
  TokenId?: string | undefined;

  /**
   * <p>Token type.</p>
   * @public
   */
  TokenType?: TokenType | undefined;

  /**
   * <p>Refresh token, encoded as a JWT token.</p>
   * @public
   */
  Token?: string | undefined;
}

/**
 * @public
 */
export interface DeleteGrantRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the grant.</p>
   * @public
   */
  GrantArn: string | undefined;

  /**
   * <p>The Status reason for the delete request.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>Current version of the grant.</p>
   * @public
   */
  Version: string | undefined;
}

/**
 * @public
 */
export interface DeleteGrantResponse {
  /**
   * <p>Grant ARN.</p>
   * @public
   */
  GrantArn?: string | undefined;

  /**
   * <p>Grant status.</p>
   * @public
   */
  Status?: GrantStatus | undefined;

  /**
   * <p>Grant version.</p>
   * @public
   */
  Version?: string | undefined;
}

/**
 * @public
 */
export interface DeleteLicenseRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license.</p>
   * @public
   */
  LicenseArn: string | undefined;

  /**
   * <p>Current version of the license.</p>
   * @public
   */
  SourceVersion: string | undefined;
}

/**
 * @public
 */
export interface DeleteLicenseResponse {
  /**
   * <p>License status.</p>
   * @public
   */
  Status?: LicenseDeletionStatus | undefined;

  /**
   * <p>Date when the license is deleted.</p>
   * @public
   */
  DeletionDate?: string | undefined;
}

/**
 * @public
 */
export interface DeleteLicenseAssetGroupRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license asset group.</p>
   * @public
   */
  LicenseAssetGroupArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteLicenseAssetGroupResponse {
  /**
   * <p>License asset group status.</p>
   * @public
   */
  Status: LicenseAssetGroupStatus | undefined;
}

/**
 * @public
 */
export interface DeleteLicenseAssetRulesetRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license asset ruleset.</p>
   * @public
   */
  LicenseAssetRulesetArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteLicenseAssetRulesetResponse {}

/**
 * @public
 */
export interface DeleteLicenseConfigurationRequest {
  /**
   * <p>ID of the license configuration.</p>
   * @public
   */
  LicenseConfigurationArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteLicenseConfigurationResponse {}

/**
 * @public
 */
export interface DeleteLicenseManagerReportGeneratorRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the report generator to be deleted.</p>
   * @public
   */
  LicenseManagerReportGeneratorArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteLicenseManagerReportGeneratorResponse {}

/**
 * @public
 */
export interface DeleteTokenRequest {
  /**
   * <p>Token ID.</p>
   * @public
   */
  TokenId: string | undefined;
}

/**
 * @public
 */
export interface DeleteTokenResponse {}

/**
 * @public
 */
export interface ExtendLicenseConsumptionRequest {
  /**
   * <p>License consumption token.</p>
   * @public
   */
  LicenseConsumptionToken: string | undefined;

  /**
   * <p>Checks whether you have the required permissions for the action, without actually making the request. Provides an error response if you do not have the required permissions.</p>
   * @public
   */
  DryRun?: boolean | undefined;
}

/**
 * @public
 */
export interface ExtendLicenseConsumptionResponse {
  /**
   * <p>License consumption token.</p>
   * @public
   */
  LicenseConsumptionToken?: string | undefined;

  /**
   * <p>Date and time at which the license consumption expires.</p>
   * @public
   */
  Expiration?: string | undefined;
}

/**
 * @public
 */
export interface GetAccessTokenRequest {
  /**
   * <p>Refresh token, encoded as a JWT token.</p>
   * @public
   */
  Token: string | undefined;

  /**
   * <p>Token properties to validate against those present in the JWT token.</p>
   * @public
   */
  TokenProperties?: string[] | undefined;
}

/**
 * @public
 */
export interface GetAccessTokenResponse {
  /**
   * <p>Temporary access token.</p>
   * @public
   */
  AccessToken?: string | undefined;
}

/**
 * @public
 */
export interface GetGrantRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the grant.</p>
   * @public
   */
  GrantArn: string | undefined;

  /**
   * <p>Grant version.</p>
   * @public
   */
  Version?: string | undefined;
}

/**
 * <p>Describes a grant.</p>
 * @public
 */
export interface Grant {
  /**
   * <p>Amazon Resource Name (ARN) of the grant.</p>
   * @public
   */
  GrantArn: string | undefined;

  /**
   * <p>Grant name.</p>
   * @public
   */
  GrantName: string | undefined;

  /**
   * <p>Parent ARN.</p>
   * @public
   */
  ParentArn: string | undefined;

  /**
   * <p>License ARN.</p>
   * @public
   */
  LicenseArn: string | undefined;

  /**
   * <p>The grantee principal ARN.</p>
   * @public
   */
  GranteePrincipalArn: string | undefined;

  /**
   * <p>Home Region of the grant.</p>
   * @public
   */
  HomeRegion: string | undefined;

  /**
   * <p>Grant status.</p>
   * @public
   */
  GrantStatus: GrantStatus | undefined;

  /**
   * <p>Grant status reason.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>Grant version.</p>
   * @public
   */
  Version: string | undefined;

  /**
   * <p>Granted operations.</p>
   * @public
   */
  GrantedOperations: AllowedOperation[] | undefined;

  /**
   * <p>The options specified for the grant.</p>
   * @public
   */
  Options?: Options | undefined;

  /**
   * <p>The type of the grant. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>BuyerGrant</code> - Grants the entitlement to use the license.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DelegateGrant</code> - Gives the grantee read-only visibility into the
   *                licenses and grants distributed to buyers, with no entitlement to use them.</p>
   *             </li>
   *          </ul>
   * @public
   */
  GrantType?: GrantType | undefined;
}

/**
 * @public
 */
export interface GetGrantResponse {
  /**
   * <p>Grant details.</p>
   * @public
   */
  Grant?: Grant | undefined;
}

/**
 * @public
 */
export interface GetLicenseRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license.</p>
   * @public
   */
  LicenseArn: string | undefined;

  /**
   * <p>License version.</p>
   * @public
   */
  Version?: string | undefined;
}

/**
 * <p>Details associated with the issuer of a license.</p>
 * @public
 */
export interface IssuerDetails {
  /**
   * <p>Issuer name.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>Asymmetric KMS key from Key Management Service. The KMS key must have a key usage of sign and verify,
   *          and support the RSASSA-PSS SHA-256 signing algorithm.</p>
   * @public
   */
  SignKey?: string | undefined;

  /**
   * <p>Issuer key fingerprint.</p>
   * @public
   */
  KeyFingerprint?: string | undefined;
}

/**
 * <p>Software license that is managed in License Manager.</p>
 * @public
 */
export interface License {
  /**
   * <p>Amazon Resource Name (ARN) of the license.</p>
   * @public
   */
  LicenseArn?: string | undefined;

  /**
   * <p>License name.</p>
   * @public
   */
  LicenseName?: string | undefined;

  /**
   * <p>Product name.</p>
   * @public
   */
  ProductName?: string | undefined;

  /**
   * <p>Product SKU.</p>
   * @public
   */
  ProductSKU?: string | undefined;

  /**
   * <p>License issuer.</p>
   * @public
   */
  Issuer?: IssuerDetails | undefined;

  /**
   * <p>Home Region of the license.</p>
   * @public
   */
  HomeRegion?: string | undefined;

  /**
   * <p>License status.</p>
   * @public
   */
  Status?: LicenseStatus | undefined;

  /**
   * <p>Date and time range during which the license is valid, in ISO8601-UTC format.</p>
   * @public
   */
  Validity?: DatetimeRange | undefined;

  /**
   * <p>License beneficiary.</p>
   * @public
   */
  Beneficiary?: string | undefined;

  /**
   * <p>License entitlements.</p>
   * @public
   */
  Entitlements?: Entitlement[] | undefined;

  /**
   * <p>Configuration for consumption of the license.</p>
   * @public
   */
  ConsumptionConfiguration?: ConsumptionConfiguration | undefined;

  /**
   * <p>License metadata.</p>
   * @public
   */
  LicenseMetadata?: Metadata[] | undefined;

  /**
   * <p>License creation time.</p>
   * @public
   */
  CreateTime?: string | undefined;

  /**
   * <p>License version.</p>
   * @public
   */
  Version?: string | undefined;
}

/**
 * @public
 */
export interface GetLicenseResponse {
  /**
   * <p>License details.</p>
   * @public
   */
  License?: License | undefined;
}

/**
 * @public
 */
export interface GetLicenseAssetGroupRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license asset group.</p>
   * @public
   */
  LicenseAssetGroupArn: string | undefined;
}

/**
 * <p>License asset group.</p>
 * @public
 */
export interface LicenseAssetGroup {
  /**
   * <p>License asset group name.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>License asset group description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>License asset group configurations.</p>
   * @public
   */
  LicenseAssetGroupConfigurations?: LicenseAssetGroupConfiguration[] | undefined;

  /**
   * <p>ARNs of associated license asset rulesets.</p>
   * @public
   */
  AssociatedLicenseAssetRulesetARNs: string[] | undefined;

  /**
   * <p>License asset group properties.</p>
   * @public
   */
  Properties?: LicenseAssetGroupProperty[] | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the license asset group.</p>
   * @public
   */
  LicenseAssetGroupArn: string | undefined;

  /**
   * <p>License asset group status.</p>
   * @public
   */
  Status: LicenseAssetGroupStatus | undefined;

  /**
   * <p>License asset group status message.</p>
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * <p>Latest usage analysis time.</p>
   * @public
   */
  LatestUsageAnalysisTime?: Date | undefined;

  /**
   * <p>Latest resource discovery time.</p>
   * @public
   */
  LatestResourceDiscoveryTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetLicenseAssetGroupResponse {
  /**
   * <p>License asset group.</p>
   * @public
   */
  LicenseAssetGroup: LicenseAssetGroup | undefined;
}

/**
 * @public
 */
export interface GetLicenseAssetRulesetRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license asset ruleset.</p>
   * @public
   */
  LicenseAssetRulesetArn: string | undefined;
}

/**
 * <p>License asset ruleset.</p>
 * @public
 */
export interface LicenseAssetRuleset {
  /**
   * <p>License asset ruleset name.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>License asset ruleset description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>License asset rules.</p>
   * @public
   */
  Rules: LicenseAssetRule[] | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the license asset ruleset.</p>
   * @public
   */
  LicenseAssetRulesetArn: string | undefined;
}

/**
 * @public
 */
export interface GetLicenseAssetRulesetResponse {
  /**
   * <p>License asset ruleset.</p>
   * @public
   */
  LicenseAssetRuleset: LicenseAssetRuleset | undefined;
}

/**
 * @public
 */
export interface GetLicenseConfigurationRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license configuration.</p>
   * @public
   */
  LicenseConfigurationArn: string | undefined;
}

/**
 * <p>Details about license consumption.</p>
 * @public
 */
export interface ConsumedLicenseSummary {
  /**
   * <p>Resource type of the resource consuming a license.</p>
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * <p>Number of licenses consumed by the resource.</p>
   * @public
   */
  ConsumedLicenses?: number | undefined;
}

/**
 * <p>Summary information about a managed resource.</p>
 * @public
 */
export interface ManagedResourceSummary {
  /**
   * <p>Type of resource associated with a license.</p>
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * <p>Number of resources associated with licenses.</p>
   * @public
   */
  AssociationCount?: number | undefined;
}

/**
 * @public
 */
export interface GetLicenseConfigurationResponse {
  /**
   * <p>Unique ID for the license configuration.</p>
   * @public
   */
  LicenseConfigurationId?: string | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the license configuration.</p>
   * @public
   */
  LicenseConfigurationArn?: string | undefined;

  /**
   * <p>Name of the license configuration.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>Description of the license configuration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Dimension for which the licenses are counted.</p>
   * @public
   */
  LicenseCountingType?: LicenseCountingType | undefined;

  /**
   * <p>License rules.</p>
   * @public
   */
  LicenseRules?: string[] | undefined;

  /**
   * <p>Number of available licenses.</p>
   * @public
   */
  LicenseCount?: number | undefined;

  /**
   * <p>Sets the number of available licenses as a hard limit.</p>
   * @public
   */
  LicenseCountHardLimit?: boolean | undefined;

  /**
   * <p>Number of licenses assigned to resources.</p>
   * @public
   */
  ConsumedLicenses?: number | undefined;

  /**
   * <p>License configuration status.</p>
   * @public
   */
  Status?: string | undefined;

  /**
   * <p>Account ID of the owner of the license configuration.</p>
   * @public
   */
  OwnerAccountId?: string | undefined;

  /**
   * <p>Summaries of the licenses consumed by resources.</p>
   * @public
   */
  ConsumedLicenseSummaryList?: ConsumedLicenseSummary[] | undefined;

  /**
   * <p>Summaries of the managed resources.</p>
   * @public
   */
  ManagedResourceSummaryList?: ManagedResourceSummary[] | undefined;

  /**
   * <p>Tags for the license configuration.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Product information.</p>
   * @public
   */
  ProductInformationList?: ProductInformation[] | undefined;

  /**
   * <p>Automated discovery information.</p>
   * @public
   */
  AutomatedDiscoveryInformation?: AutomatedDiscoveryInformation | undefined;

  /**
   * <p>When true, disassociates a resource when software is uninstalled.</p>
   * @public
   */
  DisassociateWhenNotFound?: boolean | undefined;

  /**
   * <p>License Expiry.</p>
   * @public
   */
  LicenseExpiry?: number | undefined;
}

/**
 * @public
 */
export interface GetLicenseConversionTaskRequest {
  /**
   * <p>ID of the license type conversion task to retrieve information on.</p>
   * @public
   */
  LicenseConversionTaskId: string | undefined;
}

/**
 * @public
 */
export interface GetLicenseConversionTaskResponse {
  /**
   * <p>ID of the license type conversion task.</p>
   * @public
   */
  LicenseConversionTaskId?: string | undefined;

  /**
   * <p>Amazon Resource Names (ARN) of the resources the license conversion task is associated with.</p>
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * <p>Information about the license type converted from.</p>
   * @public
   */
  SourceLicenseContext?: LicenseConversionContext | undefined;

  /**
   * <p>Information about the license type converted to.</p>
   * @public
   */
  DestinationLicenseContext?: LicenseConversionContext | undefined;

  /**
   * <p>The status message for the conversion task.</p>
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * <p>Status of the license type conversion task.</p>
   * @public
   */
  Status?: LicenseConversionTaskStatus | undefined;

  /**
   * <p>Time at which the license type conversion task was started .</p>
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * <p>Amount of time to complete the license type conversion.</p>
   * @public
   */
  LicenseConversionTime?: Date | undefined;

  /**
   * <p>Time at which the license type conversion task was completed.</p>
   * @public
   */
  EndTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetLicenseManagerReportGeneratorRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the report generator.</p>
   * @public
   */
  LicenseManagerReportGeneratorArn: string | undefined;
}

/**
 * <p>Details of the S3 bucket that report generator reports are published to.</p>
 * @public
 */
export interface S3Location {
  /**
   * <p>Name of the S3 bucket reports are published to.</p>
   * @public
   */
  bucket?: string | undefined;

  /**
   * <p>Prefix of the S3 bucket reports are published to.</p>
   * @public
   */
  keyPrefix?: string | undefined;
}

/**
 * <p>Describe the details of a report generator.</p>
 * @public
 */
export interface ReportGenerator {
  /**
   * <p>Name of the report generator.</p>
   * @public
   */
  ReportGeneratorName?: string | undefined;

  /**
   * <p>Type of reports that are generated.</p>
   * @public
   */
  ReportType?: ReportType[] | undefined;

  /**
   * <p>License configuration type for this generator.</p>
   * @public
   */
  ReportContext?: ReportContext | undefined;

  /**
   * <p>Details about how frequently reports are generated.</p>
   * @public
   */
  ReportFrequency?: ReportFrequency | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the report generator.</p>
   * @public
   */
  LicenseManagerReportGeneratorArn?: string | undefined;

  /**
   * <p>Status of the last report generation attempt.</p>
   * @public
   */
  LastRunStatus?: string | undefined;

  /**
   * <p>Failure message for the last report generation attempt.</p>
   * @public
   */
  LastRunFailureReason?: string | undefined;

  /**
   * <p>Time the last report was generated at.</p>
   * @public
   */
  LastReportGenerationTime?: string | undefined;

  /**
   * <p>The Amazon Web Services account ID used to create the report generator.</p>
   * @public
   */
  ReportCreatorAccount?: string | undefined;

  /**
   * <p>Description of the report generator.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Details of the S3 bucket that report generator reports are published to.</p>
   * @public
   */
  S3Location?: S3Location | undefined;

  /**
   * <p>Time the report was created.</p>
   * @public
   */
  CreateTime?: string | undefined;

  /**
   * <p>Tags associated with the report generator.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface GetLicenseManagerReportGeneratorResponse {
  /**
   * <p>A report generator that creates periodic reports about your license configurations.</p>
   * @public
   */
  ReportGenerator?: ReportGenerator | undefined;
}

/**
 * @public
 */
export interface GetLicenseUsageRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license.</p>
   * @public
   */
  LicenseArn: string | undefined;
}

/**
 * <p>Usage associated with an entitlement resource.</p>
 * @public
 */
export interface EntitlementUsage {
  /**
   * <p>Entitlement usage name.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>Resource usage consumed.</p>
   * @public
   */
  ConsumedValue: string | undefined;

  /**
   * <p>Maximum entitlement usage count.</p>
   * @public
   */
  MaxCount?: string | undefined;

  /**
   * <p>Entitlement usage unit.</p>
   * @public
   */
  Unit: EntitlementDataUnit | undefined;
}

/**
 * <p>Describes the entitlement usage associated with a license.</p>
 * @public
 */
export interface LicenseUsage {
  /**
   * <p>License entitlement usages.</p>
   * @public
   */
  EntitlementUsages?: EntitlementUsage[] | undefined;
}

/**
 * @public
 */
export interface GetLicenseUsageResponse {
  /**
   * <p>License usage details.</p>
   * @public
   */
  LicenseUsage?: LicenseUsage | undefined;
}

/**
 * @public
 */
export interface GetServiceSettingsRequest {}

/**
 * <p>Configuration information for Organizations.</p>
 * @public
 */
export interface OrganizationConfiguration {
  /**
   * <p>Enables Organizations integration.</p>
   * @public
   */
  EnableIntegration: boolean | undefined;
}

/**
 * <p>Status information for cross-account discovery service.</p>
 * @public
 */
export interface CrossAccountDiscoveryServiceStatus {
  /**
   * <p>Status message for cross-account discovery service.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * <p>Status information for a specific region.</p>
 * @public
 */
export interface RegionStatus {
  /**
   * <p>Status value for the region.</p>
   * @public
   */
  Status?: string | undefined;
}

/**
 * <p>Status information for cross-region discovery.</p>
 * @public
 */
export interface CrossRegionDiscoveryStatus {
  /**
   * <p>Map of region status messages for cross-region discovery.</p>
   * @public
   */
  Message?: Record<string, RegionStatus> | undefined;
}

/**
 * <p>Overall service status information for License Manager.</p>
 * @public
 */
export interface ServiceStatus {
  /**
   * <p>Status of cross-account discovery service.</p>
   * @public
   */
  CrossAccountDiscovery?: CrossAccountDiscoveryServiceStatus | undefined;

  /**
   * <p>Status of cross-region discovery service.</p>
   * @public
   */
  CrossRegionDiscovery?: CrossRegionDiscoveryStatus | undefined;
}

/**
 * @public
 */
export interface GetServiceSettingsResponse {
  /**
   * <p>Regional S3 bucket path for storing reports, license trail event data, discovery data,
   *          and so on.</p>
   * @public
   */
  S3BucketArn?: string | undefined;

  /**
   * <p>SNS topic configured to receive notifications from License Manager.</p>
   * @public
   */
  SnsTopicArn?: string | undefined;

  /**
   * <p>Indicates whether Organizations is integrated with License Manager for
   *          cross-account discovery.</p>
   * @public
   */
  OrganizationConfiguration?: OrganizationConfiguration | undefined;

  /**
   * <p>Indicates whether cross-account discovery is enabled.</p>
   * @public
   */
  EnableCrossAccountsDiscovery?: boolean | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the resource share. The License Manager management account
   *          provides member accounts with access to this share.</p>
   * @public
   */
  LicenseManagerResourceShareArn?: string | undefined;

  /**
   * <p>Cross region discovery home region.</p>
   * @public
   */
  CrossRegionDiscoveryHomeRegion?: string | undefined;

  /**
   * <p>Cross region discovery source regions.</p>
   * @public
   */
  CrossRegionDiscoverySourceRegions?: string[] | undefined;

  /**
   * <p>Service status.</p>
   * @public
   */
  ServiceStatus?: ServiceStatus | undefined;
}

/**
 * @public
 */
export interface ListAssetsForLicenseAssetGroupRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license asset group.</p>
   * @public
   */
  LicenseAssetGroupArn: string | undefined;

  /**
   * <p>Asset type. The possible values are <code>Instance</code> | <code>License</code> | <code>LicenseConfiguration</code>.</p>
   * @public
   */
  AssetType: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssetsForLicenseAssetGroupResponse {
  /**
   * <p>Assets.</p>
   * @public
   */
  Assets?: Asset[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssociationsForLicenseConfigurationRequest {
  /**
   * <p>Amazon Resource Name (ARN) of a license configuration.</p>
   * @public
   */
  LicenseConfigurationArn: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Describes an association with a license configuration.</p>
 * @public
 */
export interface LicenseConfigurationAssociation {
  /**
   * <p>Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * <p>Type of server resource.</p>
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * <p>ID of the Amazon Web Services account that owns the resource consuming licenses.</p>
   * @public
   */
  ResourceOwnerId?: string | undefined;

  /**
   * <p>Time when the license configuration was associated with the resource.</p>
   * @public
   */
  AssociationTime?: Date | undefined;

  /**
   * <p>Scope of AMI associations. The possible value is <code>cross-account</code>.</p>
   * @public
   */
  AmiAssociationScope?: string | undefined;
}

/**
 * @public
 */
export interface ListAssociationsForLicenseConfigurationResponse {
  /**
   * <p>Information about the associations for the license configuration.</p>
   * @public
   */
  LicenseConfigurationAssociations?: LicenseConfigurationAssociation[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>A filter name and value pair that is used to return more specific results from a
 *          describe operation. Filters can be used to match a set of resources by specific criteria,
 *          such as tags, attributes, or IDs.</p>
 * @public
 */
export interface Filter {
  /**
   * <p>Name of the filter. Filter names are case-sensitive.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The value of the filter, which is case-sensitive. You can only specify one value for the filter.</p>
   * @public
   */
  Values?: string[] | undefined;
}

/**
 * @public
 */
export interface ListDistributedGrantsRequest {
  /**
   * <p>Amazon Resource Names (ARNs) of the grants.</p>
   * @public
   */
  GrantArns?: string[] | undefined;

  /**
   * <p>Filters to scope the results. The following filters are supported:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>LicenseArn</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>GrantStatus</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>GranteePrincipalARN</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ProductSKU</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>LicenseIssuerName</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListDistributedGrantsResponse {
  /**
   * <p>Distributed grant details.</p>
   * @public
   */
  Grants?: Grant[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFailuresForLicenseConfigurationOperationsRequest {
  /**
   * <p>Amazon Resource Name of the license configuration.</p>
   * @public
   */
  LicenseConfigurationArn: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Describes the failure of a license operation.</p>
 * @public
 */
export interface LicenseOperationFailure {
  /**
   * <p>Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * <p>Resource type.</p>
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * <p>Error message.</p>
   * @public
   */
  ErrorMessage?: string | undefined;

  /**
   * <p>Failure time.</p>
   * @public
   */
  FailureTime?: Date | undefined;

  /**
   * <p>Name of the operation.</p>
   * @public
   */
  OperationName?: string | undefined;

  /**
   * <p>ID of the Amazon Web Services account that owns the resource.</p>
   * @public
   */
  ResourceOwnerId?: string | undefined;

  /**
   * <p>The requester is "License Manager Automated Discovery".</p>
   * @public
   */
  OperationRequestedBy?: string | undefined;

  /**
   * <p>Reserved.</p>
   * @public
   */
  MetadataList?: Metadata[] | undefined;
}

/**
 * @public
 */
export interface ListFailuresForLicenseConfigurationOperationsResponse {
  /**
   * <p>License configuration operations that failed.</p>
   * @public
   */
  LicenseOperationFailureList?: LicenseOperationFailure[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLicenseAssetGroupsRequest {
  /**
   * <p>Filters to scope the results. Following filters are supported</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>LicenseAssetRulesetArn</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLicenseAssetGroupsResponse {
  /**
   * <p>License asset groups.</p>
   * @public
   */
  LicenseAssetGroups?: LicenseAssetGroup[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLicenseAssetRulesetsRequest {
  /**
   * <p>Filters to scope the results. Following filters are supported</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Name</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * <p>Specifies whether to show License Manager managed license asset rulesets.</p>
   * @public
   */
  ShowAWSManagedLicenseAssetRulesets?: boolean | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLicenseAssetRulesetsResponse {
  /**
   * <p>License asset rulesets.</p>
   * @public
   */
  LicenseAssetRulesets?: LicenseAssetRuleset[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLicenseConfigurationsRequest {
  /**
   * <p>Amazon Resource Names (ARN) of the license configurations.</p>
   * @public
   */
  LicenseConfigurationArns?: string[] | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Filters to scope the results. The following filters and logical operators
   *         are supported:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>licenseCountingType</code> - The dimension for which licenses are counted.
   *                Possible values are <code>vCPU</code> | <code>Instance</code> | <code>Core</code> | <code>Socket</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>enforceLicenseCount</code> - A Boolean value that indicates whether hard license enforcement is used.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>usagelimitExceeded</code> - A Boolean value that indicates whether the available licenses have been exceeded.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * <p>A license configuration is an abstraction of a customer license agreement that can be
 *          consumed and enforced by License Manager. Components include specifications for the license
 *          type (licensing by instance, socket, CPU, or vCPU), allowed tenancy (shared tenancy,
 *          Dedicated Instance, Dedicated Host, or all of these), host affinity (how long a VM
 *          must be associated with a host), and the number of licenses purchased and used.</p>
 * @public
 */
export interface LicenseConfiguration {
  /**
   * <p>Unique ID of the license configuration.</p>
   * @public
   */
  LicenseConfigurationId?: string | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the license configuration.</p>
   * @public
   */
  LicenseConfigurationArn?: string | undefined;

  /**
   * <p>Name of the license configuration.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>Description of the license configuration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Dimension to use to track the license inventory.</p>
   * @public
   */
  LicenseCountingType?: LicenseCountingType | undefined;

  /**
   * <p>License rules.</p>
   * @public
   */
  LicenseRules?: string[] | undefined;

  /**
   * <p>Number of licenses managed by the license configuration.</p>
   * @public
   */
  LicenseCount?: number | undefined;

  /**
   * <p>Number of available licenses as a hard limit.</p>
   * @public
   */
  LicenseCountHardLimit?: boolean | undefined;

  /**
   * <p>When true, disassociates a resource when software is uninstalled.</p>
   * @public
   */
  DisassociateWhenNotFound?: boolean | undefined;

  /**
   * <p>Number of licenses consumed. </p>
   * @public
   */
  ConsumedLicenses?: number | undefined;

  /**
   * <p>Status of the license configuration.</p>
   * @public
   */
  Status?: string | undefined;

  /**
   * <p>Account ID of the license configuration's owner.</p>
   * @public
   */
  OwnerAccountId?: string | undefined;

  /**
   * <p>Summaries for licenses consumed by various resources.</p>
   * @public
   */
  ConsumedLicenseSummaryList?: ConsumedLicenseSummary[] | undefined;

  /**
   * <p>Summaries for managed resources.</p>
   * @public
   */
  ManagedResourceSummaryList?: ManagedResourceSummary[] | undefined;

  /**
   * <p>Product information.</p>
   * @public
   */
  ProductInformationList?: ProductInformation[] | undefined;

  /**
   * <p>Automated discovery information.</p>
   * @public
   */
  AutomatedDiscoveryInformation?: AutomatedDiscoveryInformation | undefined;

  /**
   * <p>License configuration expiry time in Unix timestamp format.</p>
   * @public
   */
  LicenseExpiry?: number | undefined;
}

/**
 * @public
 */
export interface ListLicenseConfigurationsResponse {
  /**
   * <p>Information about the license configurations.</p>
   * @public
   */
  LicenseConfigurations?: LicenseConfiguration[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLicenseConfigurationsForOrganizationRequest {
  /**
   * <p>License configuration ARNs.</p>
   * @public
   */
  LicenseConfigurationArns?: string[] | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Filters to scope the results.</p>
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * @public
 */
export interface ListLicenseConfigurationsForOrganizationResponse {
  /**
   * <p>License configurations.</p>
   * @public
   */
  LicenseConfigurations?: LicenseConfiguration[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLicenseConversionTasksRequest {
  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>
   *          Filters to scope the results. Valid filters are <code>ResourceArns</code> and <code>Status</code>.
   *       </p>
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * <p>Information about a license type conversion task.</p>
 * @public
 */
export interface LicenseConversionTask {
  /**
   * <p>The ID of the license type conversion task.</p>
   * @public
   */
  LicenseConversionTaskId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the resource associated with the license type
   *          conversion task.</p>
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * <p>Information about the license type this conversion task converted from.</p>
   * @public
   */
  SourceLicenseContext?: LicenseConversionContext | undefined;

  /**
   * <p>Information about the license type this conversion task converted to.</p>
   * @public
   */
  DestinationLicenseContext?: LicenseConversionContext | undefined;

  /**
   * <p>The status of the conversion task.</p>
   * @public
   */
  Status?: LicenseConversionTaskStatus | undefined;

  /**
   * <p>The status message for the conversion task.</p>
   * @public
   */
  StatusMessage?: string | undefined;

  /**
   * <p>The time the conversion task was started at.</p>
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * <p>The time the usage operation value of the resource was changed.</p>
   * @public
   */
  LicenseConversionTime?: Date | undefined;

  /**
   * <p>The time the conversion task was completed.</p>
   * @public
   */
  EndTime?: Date | undefined;
}

/**
 * @public
 */
export interface ListLicenseConversionTasksResponse {
  /**
   * <p>Information about the license configuration tasks for your account.</p>
   * @public
   */
  LicenseConversionTasks?: LicenseConversionTask[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLicenseManagerReportGeneratorsRequest {
  /**
   * <p>Filters to scope the results. The following filters are supported: </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>LicenseConfigurationArn</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListLicenseManagerReportGeneratorsResponse {
  /**
   * <p>A report generator that creates periodic reports about your license configurations.</p>
   * @public
   */
  ReportGenerators?: ReportGenerator[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLicensesRequest {
  /**
   * <p>Amazon Resource Names (ARNs) of the licenses.</p>
   * @public
   */
  LicenseArns?: string[] | undefined;

  /**
   * <p>Filters to scope the results. The following filters are supported:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Beneficiary</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ProductSKU</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Fingerprint</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Status</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListLicensesResponse {
  /**
   * <p>License details.</p>
   * @public
   */
  Licenses?: License[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLicenseSpecificationsForResourceRequest {
  /**
   * <p>Amazon Resource Name (ARN) of a resource that has an associated license configuration.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Details for associating a license configuration with a resource.</p>
 * @public
 */
export interface LicenseSpecification {
  /**
   * <p>Amazon Resource Name (ARN) of the license configuration.</p>
   * @public
   */
  LicenseConfigurationArn: string | undefined;

  /**
   * <p>Scope of AMI associations. The possible value is <code>cross-account</code>.</p>
   * @public
   */
  AmiAssociationScope?: string | undefined;
}

/**
 * @public
 */
export interface ListLicenseSpecificationsForResourceResponse {
  /**
   * <p>License configurations associated with a resource.</p>
   * @public
   */
  LicenseSpecifications?: LicenseSpecification[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLicenseVersionsRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license.</p>
   * @public
   */
  LicenseArn: string | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListLicenseVersionsResponse {
  /**
   * <p>License details.</p>
   * @public
   */
  Licenses?: License[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListReceivedGrantsRequest {
  /**
   * <p>Amazon Resource Names (ARNs) of the grants.</p>
   * @public
   */
  GrantArns?: string[] | undefined;

  /**
   * <p>Filters to scope the results. The following filters are supported:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ProductSKU</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>LicenseIssuerName</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>LicenseArn</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>GrantStatus</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>GranterAccountId</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListReceivedGrantsResponse {
  /**
   * <p>Received grant details.</p>
   * @public
   */
  Grants?: Grant[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListReceivedGrantsForOrganizationRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the received license.</p>
   * @public
   */
  LicenseArn: string | undefined;

  /**
   * <p>Filters to scope the results. The following filters are supported:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ParentArn</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>GranteePrincipalArn</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListReceivedGrantsForOrganizationResponse {
  /**
   * <p>Lists the grants the organization has received.</p>
   * @public
   */
  Grants?: Grant[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListReceivedLicensesRequest {
  /**
   * <p>Amazon Resource Names (ARNs) of the licenses.</p>
   * @public
   */
  LicenseArns?: string[] | undefined;

  /**
   * <p>Filters to scope the results. The following filters are supported:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ProductSKU</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Status</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Fingerprint</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>IssuerName</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>Beneficiary</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>Metadata associated with received licenses and grants.</p>
 * @public
 */
export interface ReceivedMetadata {
  /**
   * <p>Received status.</p>
   * @public
   */
  ReceivedStatus?: ReceivedStatus | undefined;

  /**
   * <p>Received status reason.</p>
   * @public
   */
  ReceivedStatusReason?: string | undefined;

  /**
   * <p>Allowed operations.</p>
   * @public
   */
  AllowedOperations?: AllowedOperation[] | undefined;

  /**
   * <p>The type of the grant through which the license was received. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>BuyerGrant</code> - Grants you the entitlement to use the license.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DelegateGrant</code> - Gives you read-only visibility into the licenses and
   *                grants distributed to buyers, with no entitlement to use them.</p>
   *             </li>
   *          </ul>
   * @public
   */
  GrantType?: GrantType | undefined;
}

/**
 * <p>Describes a license that is granted to a grantee.</p>
 * @public
 */
export interface GrantedLicense {
  /**
   * <p>Amazon Resource Name (ARN) of the license.</p>
   * @public
   */
  LicenseArn?: string | undefined;

  /**
   * <p>License name.</p>
   * @public
   */
  LicenseName?: string | undefined;

  /**
   * <p>Product name.</p>
   * @public
   */
  ProductName?: string | undefined;

  /**
   * <p>Product SKU.</p>
   * @public
   */
  ProductSKU?: string | undefined;

  /**
   * <p>Granted license issuer.</p>
   * @public
   */
  Issuer?: IssuerDetails | undefined;

  /**
   * <p>Home Region of the granted license.</p>
   * @public
   */
  HomeRegion?: string | undefined;

  /**
   * <p>Granted license status.</p>
   * @public
   */
  Status?: LicenseStatus | undefined;

  /**
   * <p>Date and time range during which the granted license is valid, in ISO8601-UTC format.</p>
   * @public
   */
  Validity?: DatetimeRange | undefined;

  /**
   * <p>Granted license beneficiary.</p>
   * @public
   */
  Beneficiary?: string | undefined;

  /**
   * <p>License entitlements.</p>
   * @public
   */
  Entitlements?: Entitlement[] | undefined;

  /**
   * <p>Configuration for consumption of the license.</p>
   * @public
   */
  ConsumptionConfiguration?: ConsumptionConfiguration | undefined;

  /**
   * <p>Granted license metadata.</p>
   * @public
   */
  LicenseMetadata?: Metadata[] | undefined;

  /**
   * <p>Creation time of the granted license.</p>
   * @public
   */
  CreateTime?: string | undefined;

  /**
   * <p>Version of the granted license.</p>
   * @public
   */
  Version?: string | undefined;

  /**
   * <p>Granted license received metadata.</p>
   * @public
   */
  ReceivedMetadata?: ReceivedMetadata | undefined;
}

/**
 * @public
 */
export interface ListReceivedLicensesResponse {
  /**
   * <p>Received license details.</p>
   * @public
   */
  Licenses?: GrantedLicense[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListReceivedLicensesForOrganizationRequest {
  /**
   * <p>Filters to scope the results. The following filters are supported:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>Beneficiary</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ProductSKU</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListReceivedLicensesForOrganizationResponse {
  /**
   * <p>Lists the licenses the organization has received.</p>
   * @public
   */
  Licenses?: GrantedLicense[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>An inventory filter.</p>
 * @public
 */
export interface InventoryFilter {
  /**
   * <p>Name of the filter.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>Condition of the filter.</p>
   * @public
   */
  Condition: InventoryFilterCondition | undefined;

  /**
   * <p>Value of the filter.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * @public
 */
export interface ListResourceInventoryRequest {
  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Filters to scope the results. The following filters and logical operators
   *         are supported:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>account_id</code> - The ID of the Amazon Web Services account that owns the resource.
   *                Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>application_name</code> - The name of the application.
   *                Logical operators are <code>EQUALS</code> | <code>BEGINS_WITH</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>license_included</code> - The type of license included.
   *                Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.
   *                Possible values are <code>sql-server-enterprise</code> |
   *                <code>sql-server-standard</code> |
   *                <code>sql-server-web</code> |
   *                <code>windows-server-datacenter</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>platform</code> - The platform of the resource.
   *                Logical operators are <code>EQUALS</code> | <code>BEGINS_WITH</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resource_id</code> - The ID of the resource.
   *                Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>tag:&lt;key&gt;</code> - The key/value combination of a tag assigned
   *                to the resource. Logical operators are <code>EQUALS</code> (single account) or
   *                <code>EQUALS</code> | <code>NOT_EQUALS</code> (cross account).</p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: InventoryFilter[] | undefined;
}

/**
 * <p>Details about a resource.</p>
 * @public
 */
export interface ResourceInventory {
  /**
   * <p>ID of the resource.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>Type of resource.</p>
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * <p>Platform of the resource.</p>
   * @public
   */
  Platform?: string | undefined;

  /**
   * <p>Platform version of the resource in the inventory.</p>
   * @public
   */
  PlatformVersion?: string | undefined;

  /**
   * <p>ID of the account that owns the resource.</p>
   * @public
   */
  ResourceOwningAccountId?: string | undefined;

  /**
   * <p>List of Marketplace product codes associated with the resource.</p>
   * @public
   */
  MarketplaceProductCodes?: string[] | undefined;

  /**
   * <p>Usage operation value that corresponds to the license type for billing purposes.</p>
   * @public
   */
  UsageOperation?: string | undefined;

  /**
   * <p>Amazon Machine Image (AMI) ID associated with the resource.</p>
   * @public
   */
  AmiId?: string | undefined;

  /**
   * <p>Dedicated Host ID where the resource is running.</p>
   * @public
   */
  HostId?: string | undefined;

  /**
   * <p>Region where the resource is located.</p>
   * @public
   */
  Region?: string | undefined;

  /**
   * <p>EC2 instance type of the resource.</p>
   * @public
   */
  InstanceType?: string | undefined;
}

/**
 * @public
 */
export interface ListResourceInventoryResponse {
  /**
   * <p>Information about the resources.</p>
   * @public
   */
  ResourceInventoryList?: ResourceInventory[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>Information about the tags.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface ListTokensRequest {
  /**
   * <p>Token IDs.</p>
   * @public
   */
  TokenIds?: string[] | undefined;

  /**
   * <p>Filters to scope the results. The following filter is supported:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>LicenseArns</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>Describes a token.</p>
 * @public
 */
export interface TokenData {
  /**
   * <p>Token ID.</p>
   * @public
   */
  TokenId?: string | undefined;

  /**
   * <p>Type of token generated. The supported value is <code>REFRESH_TOKEN</code>.</p>
   * @public
   */
  TokenType?: string | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the license.</p>
   * @public
   */
  LicenseArn?: string | undefined;

  /**
   * <p>Token expiration time, in ISO8601-UTC format.</p>
   * @public
   */
  ExpirationTime?: string | undefined;

  /**
   * <p>Data specified by the caller.</p>
   * @public
   */
  TokenProperties?: string[] | undefined;

  /**
   * <p>Amazon Resource Names (ARN) of the roles included in the token.</p>
   * @public
   */
  RoleArns?: string[] | undefined;

  /**
   * <p>Token status. The possible values are <code>AVAILABLE</code> and <code>DELETED</code>.</p>
   * @public
   */
  Status?: string | undefined;
}

/**
 * @public
 */
export interface ListTokensResponse {
  /**
   * <p>Received token details.</p>
   * @public
   */
  Tokens?: TokenData[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListUsageForLicenseConfigurationRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license configuration.</p>
   * @public
   */
  LicenseConfigurationArn: string | undefined;

  /**
   * <p>Maximum number of results to return in a single call.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>Filters to scope the results. The following filters and logical operators
   *         are supported:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>resourceArn</code> - The ARN of the license configuration resource.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resourceType</code> - The resource type (<code>EC2_INSTANCE</code> |
   *             	<code>EC2_HOST</code> | <code>EC2_AMI</code> | <code>SYSTEMS_MANAGER_MANAGED_INSTANCE</code>).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>resourceAccount</code> - The ID of the account that owns the resource.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * <p>Details about the usage of a resource associated with a license configuration.</p>
 * @public
 */
export interface LicenseConfigurationUsage {
  /**
   * <p>Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  ResourceArn?: string | undefined;

  /**
   * <p>Type of resource.</p>
   * @public
   */
  ResourceType?: ResourceType | undefined;

  /**
   * <p>Status of the resource.</p>
   * @public
   */
  ResourceStatus?: string | undefined;

  /**
   * <p>ID of the account that owns the resource.</p>
   * @public
   */
  ResourceOwnerId?: string | undefined;

  /**
   * <p>Time when the license configuration was initially associated with the resource.</p>
   * @public
   */
  AssociationTime?: Date | undefined;

  /**
   * <p>Number of licenses consumed by the resource.</p>
   * @public
   */
  ConsumedLicenses?: number | undefined;
}

/**
 * @public
 */
export interface ListUsageForLicenseConfigurationResponse {
  /**
   * <p>Information about the license configurations.</p>
   * @public
   */
  LicenseConfigurationUsageList?: LicenseConfigurationUsage[] | undefined;

  /**
   * <p>Token for the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface RejectGrantRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the grant.</p>
   * @public
   */
  GrantArn: string | undefined;
}

/**
 * @public
 */
export interface RejectGrantResponse {
  /**
   * <p>Grant ARN.</p>
   * @public
   */
  GrantArn?: string | undefined;

  /**
   * <p>Grant status.</p>
   * @public
   */
  Status?: GrantStatus | undefined;

  /**
   * <p>Grant version.</p>
   * @public
   */
  Version?: string | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the resource. The following examples provide an example
   *          ARN for each supported resource in License Manager:</p>
   *          <ul>
   *             <li>
   *                <p>Licenses -
   *                   <code>arn:aws:license-manager::111122223333:license:l-EXAMPLE2da7646d6861033667f20e895</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Grants -
   *                   <code>arn:aws:license-manager::111122223333:grant:g-EXAMPLE7b19f4a0ab73679b0beb52707</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>License configurations -
   *                   <code>arn:aws:license-manager:us-east-1:111122223333:license-configuration:lic-EXAMPLE6a788d4c8acd4264ff0ecf2ed2d</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Report generators -
   *                   <code>arn:aws:license-manager:us-east-1:111122223333:report-generator:r-EXAMPLE825b4a4f8fe5a3e0c88824e5fc6</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>One or more tags.</p>
   * @public
   */
  Tags: Tag[] | undefined;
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
   * <p>Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>Keys identifying the tags to remove.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * @public
 */
export interface UpdateLicenseAssetGroupRequest {
  /**
   * <p>License asset group name.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>License asset group description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>License asset group configurations.</p>
   * @public
   */
  LicenseAssetGroupConfigurations?: LicenseAssetGroupConfiguration[] | undefined;

  /**
   * <p>ARNs of associated license asset rulesets.</p>
   * @public
   */
  AssociatedLicenseAssetRulesetARNs: string[] | undefined;

  /**
   * <p>License asset group properties.</p>
   * @public
   */
  Properties?: LicenseAssetGroupProperty[] | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the license asset group.</p>
   * @public
   */
  LicenseAssetGroupArn: string | undefined;

  /**
   * <p>License asset group status. The possible values are <code>ACTIVE</code> | <code>DISABLED</code>.</p>
   * @public
   */
  Status?: LicenseAssetGroupStatus | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;
}

/**
 * @public
 */
export interface UpdateLicenseAssetGroupResponse {
  /**
   * <p>Amazon Resource Name (ARN) of the license asset group.</p>
   * @public
   */
  LicenseAssetGroupArn: string | undefined;

  /**
   * <p>License asset group status.</p>
   * @public
   */
  Status: string | undefined;
}

/**
 * @public
 */
export interface UpdateLicenseAssetRulesetRequest {
  /**
   * <p>License asset ruleset name.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>License asset ruleset description.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>License asset rules.</p>
   * @public
   */
  Rules: LicenseAssetRule[] | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the license asset ruleset.</p>
   * @public
   */
  LicenseAssetRulesetArn: string | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;
}

/**
 * @public
 */
export interface UpdateLicenseAssetRulesetResponse {
  /**
   * <p>Amazon Resource Name (ARN) of the license asset ruleset.</p>
   * @public
   */
  LicenseAssetRulesetArn: string | undefined;
}

/**
 * @public
 */
export interface UpdateLicenseConfigurationRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the license configuration.</p>
   * @public
   */
  LicenseConfigurationArn: string | undefined;

  /**
   * <p>New status of the license configuration.</p>
   * @public
   */
  LicenseConfigurationStatus?: LicenseConfigurationStatus | undefined;

  /**
   * <p>New license rule. The only rule that you can add after you create a license
   *           configuration is licenseAffinityToHost.</p>
   * @public
   */
  LicenseRules?: string[] | undefined;

  /**
   * <p>New number of licenses managed by the license configuration.</p>
   * @public
   */
  LicenseCount?: number | undefined;

  /**
   * <p>New hard limit of the number of available licenses.</p>
   * @public
   */
  LicenseCountHardLimit?: boolean | undefined;

  /**
   * <p>New name of the license configuration.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>New description of the license configuration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>New product information.</p>
   * @public
   */
  ProductInformationList?: ProductInformation[] | undefined;

  /**
   * <p>When true, disassociates a resource when software is uninstalled.</p>
   * @public
   */
  DisassociateWhenNotFound?: boolean | undefined;

  /**
   * <p>License configuration expiry time.</p>
   * @public
   */
  LicenseExpiry?: number | undefined;
}

/**
 * @public
 */
export interface UpdateLicenseConfigurationResponse {}

/**
 * @public
 */
export interface UpdateLicenseManagerReportGeneratorRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the report generator to update.</p>
   * @public
   */
  LicenseManagerReportGeneratorArn: string | undefined;

  /**
   * <p>Name of the report generator.</p>
   * @public
   */
  ReportGeneratorName: string | undefined;

  /**
   * <p>Type of reports to generate. The following report types are supported:</p>
   *          <ul>
   *             <li>
   *                <p>License configuration report - Reports the number and details of consumed licenses for a license configuration.</p>
   *             </li>
   *             <li>
   *                <p>Resource report - Reports the tracked licenses and resource consumption for a license configuration.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Type: ReportType[] | undefined;

  /**
   * <p>The report context.</p>
   * @public
   */
  ReportContext: ReportContext | undefined;

  /**
   * <p>Frequency by which reports are generated.</p>
   * @public
   */
  ReportFrequency: ReportFrequency | undefined;

  /**
   * <p>Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken: string | undefined;

  /**
   * <p>Description of the report generator.</p>
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateLicenseManagerReportGeneratorResponse {}

/**
 * @public
 */
export interface UpdateLicenseSpecificationsForResourceRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the Amazon Web Services resource.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>ARNs of the license configurations to add.</p>
   * @public
   */
  AddLicenseSpecifications?: LicenseSpecification[] | undefined;

  /**
   * <p>ARNs of the license configurations to remove.</p>
   * @public
   */
  RemoveLicenseSpecifications?: LicenseSpecification[] | undefined;
}

/**
 * @public
 */
export interface UpdateLicenseSpecificationsForResourceResponse {}

/**
 * @public
 */
export interface UpdateServiceSettingsRequest {
  /**
   * <p>Amazon Resource Name (ARN) of the Amazon S3 bucket where the License Manager information is stored.</p>
   * @public
   */
  S3BucketArn?: string | undefined;

  /**
   * <p>Amazon Resource Name (ARN) of the Amazon SNS topic used for License Manager alerts.</p>
   * @public
   */
  SnsTopicArn?: string | undefined;

  /**
   * <p>Enables integration with Organizations for cross-account discovery.</p>
   * @public
   */
  OrganizationConfiguration?: OrganizationConfiguration | undefined;

  /**
   * <p>Activates cross-account discovery.</p>
   * @public
   */
  EnableCrossAccountsDiscovery?: boolean | undefined;

  /**
   * <p>Cross region discovery enabled source regions.</p>
   * @public
   */
  EnabledDiscoverySourceRegions?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateServiceSettingsResponse {}
