// smithy-typescript generated code
import type { MetaFlowCategory, RegistrationStatus, WhatsAppDayOfWeek } from "./enums";

/**
 * <p>The tag for a resource.</p>
 * @public
 */
export interface Tag {
  /**
   * <p>The tag key.</p>
   * @public
   */
  key: string | undefined;

  /**
   * <p>The tag value.</p>
   * @public
   */
  value?: string | undefined;
}

/**
 * <p>The registration details for a linked phone number.</p>
 * @public
 */
export interface WabaPhoneNumberSetupFinalization {
  /**
   * <p>The unique identifier of the originating phone number associated with the media. Phone
   *          number identifiers are formatted as
   *          <code>phone-number-id-01234567890123456789012345678901</code>. Use the
   *          <a href="https://docs.aws.amazon.com/social-messaging/latest/APIReference/API_GetLinkedWhatsAppBusinessAccount.html">GetLinkedWhatsAppBusinessAccount</a>
   *          API action to find a phone number's id.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The PIN to use for two-step verification. To reset your PIN follow the directions in
   *          <a href="https://developers.facebook.com/docs/whatsapp/cloud-api/reference/two-step-verification/#updating-pin">Updating PIN</a> in the <i>WhatsApp Business Platform Cloud API
   *                Reference</i>.</p>
   * @public
   */
  twoFactorPin: string | undefined;

  /**
   * <p>The two letter ISO region for the location of where Meta will store data.</p>
   *          <p class="title">
   *             <b>Asia–Pacific (APAC)</b>
   *          </p>
   *          <ul>
   *             <li>
   *                <p>Australia <b>AU</b>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Indonesia <b>ID</b>
   *                </p>
   *             </li>
   *             <li>
   *                <p>India <b>IN</b>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Japan <b>JP</b>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Singapore <b>SG</b>
   *                </p>
   *             </li>
   *             <li>
   *                <p>South Korea <b>KR</b>
   *                </p>
   *             </li>
   *          </ul>
   *          <p class="title">
   *             <b>Europe</b>
   *          </p>
   *          <ul>
   *             <li>
   *                <p>Germany <b>DE</b>
   *                </p>
   *             </li>
   *             <li>
   *                <p>Switzerland <b>CH</b>
   *                </p>
   *             </li>
   *             <li>
   *                <p>United Kingdom <b>GB</b>
   *                </p>
   *             </li>
   *          </ul>
   *          <p class="title">
   *             <b>Latin America (LATAM)</b>
   *          </p>
   *          <ul>
   *             <li>
   *                <p>Brazil <b>BR</b>
   *                </p>
   *             </li>
   *          </ul>
   *          <p class="title">
   *             <b>Middle East and Africa (MEA)</b>
   *          </p>
   *          <ul>
   *             <li>
   *                <p>Bahrain <b>BH</b>
   *                </p>
   *             </li>
   *             <li>
   *                <p>South Africa <b>ZA</b>
   *                </p>
   *             </li>
   *             <li>
   *                <p>United Arab Emirates <b>AE</b>
   *                </p>
   *             </li>
   *          </ul>
   *          <p class="title">
   *             <b>North America (NORAM)</b>
   *          </p>
   *          <ul>
   *             <li>
   *                <p>Canada <b>CA</b>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  dataLocalizationRegion?: string | undefined;

  /**
   * <p>An array of key and value pair tags.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * <p>Contains information on the event destination.</p>
 * @public
 */
export interface WhatsAppBusinessAccountEventDestination {
  /**
   * <p>The ARN of the event destination.</p>
   * @public
   */
  eventDestinationArn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of an Identity and Access Management role
   *          that is able to import phone numbers and write events.</p>
   * @public
   */
  roleArn?: string | undefined;
}

/**
 * <p>The registration details for a linked WhatsApp Business Account.</p>
 * @public
 */
export interface WabaSetupFinalization {
  /**
   * <p>The ID of the linked WhatsApp Business Account, formatted as <code>waba-01234567890123456789012345678901</code>.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The event destinations for the linked WhatsApp Business Account.</p>
   * @public
   */
  eventDestinations?: WhatsAppBusinessAccountEventDestination[] | undefined;

  /**
   * <p>An array of key and value pair tags.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * <p>The details of linking a WhatsApp Business Account to your Amazon Web Services account.</p>
 * @public
 */
export interface WhatsAppSetupFinalization {
  /**
   * <p>An Amazon Web Services access token generated by <code>WhatsAppSignupCallback</code> and used by <code>WhatsAppSetupFinalization</code>.</p>
   * @public
   */
  associateInProgressToken: string | undefined;

  /**
   * <p>An array of WabaPhoneNumberSetupFinalization objects containing the details of each phone number associated with the WhatsApp Business Account.</p>
   * @public
   */
  phoneNumbers: WabaPhoneNumberSetupFinalization[] | undefined;

  /**
   * <p>Used to add a new phone number to an existing WhatsApp Business Account. This field can't be used when the <code>waba</code> field is present.</p>
   * @public
   */
  phoneNumberParent?: string | undefined;

  /**
   * <p>Used to create a new WhatsApp Business Account and add a phone number. This field can't be used when the <code>phoneNumberParent</code> field is present.</p>
   * @public
   */
  waba?: WabaSetupFinalization | undefined;
}

/**
 * <p>Contains the <code>accessToken</code> provided by Meta during signup.</p>
 * @public
 */
export interface WhatsAppSignupCallback {
  /**
   * <p>The access token for your WhatsApp Business Account. The <code>accessToken</code> value is provided by Meta.</p>
   * @public
   */
  accessToken: string | undefined;

  /**
   * <p>The URL where WhatsApp will send callback notifications for this account.</p>
   * @public
   */
  callbackUrl?: string | undefined;
}

/**
 * @public
 */
export interface AssociateWhatsAppBusinessAccountInput {
  /**
   * <p>Contains the callback access token.</p>
   * @public
   */
  signupCallback?: WhatsAppSignupCallback | undefined;

  /**
   * <p>A JSON object that contains the phone numbers and WhatsApp Business Account to link to your account.</p>
   * @public
   */
  setupFinalization?: WhatsAppSetupFinalization | undefined;
}

/**
 * <p>The details of your WhatsApp phone number.</p>
 * @public
 */
export interface WhatsAppPhoneNumberDetail {
  /**
   * <p>The ARN of the WhatsApp phone number.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The phone number for sending WhatsApp.</p>
   * @public
   */
  phoneNumber: string | undefined;

  /**
   * <p>The phone number ID. Phone number identifiers are formatted as <code>phone-number-id-01234567890123456789012345678901</code>. </p>
   * @public
   */
  phoneNumberId: string | undefined;

  /**
   * <p>The phone number ID from Meta.</p>
   * @public
   */
  metaPhoneNumberId: string | undefined;

  /**
   * <p>The display name for this phone number.</p>
   * @public
   */
  displayPhoneNumberName: string | undefined;

  /**
   * <p>The phone number that appears in the recipients display.</p>
   * @public
   */
  displayPhoneNumber: string | undefined;

  /**
   * <p>The quality rating of the phone number.</p>
   * @public
   */
  qualityRating: string | undefined;

  /**
   * <p>The geographic region where the WhatsApp phone number's data is stored and processed.</p>
   * @public
   */
  dataLocalizationRegion?: string | undefined;

  /**
   * <p>The business username of the phone number. Omitted when the phone number has no username.</p>
   * @public
   */
  username?: string | undefined;

  /**
   * <p>The status of the phone number's username: <code>approved</code> or <code>reserved</code>. Omitted when the phone number has no username.</p>
   * @public
   */
  usernameStatus?: string | undefined;
}

/**
 * <p>Contains your WhatsApp registration status and details of any unregistered WhatsApp
 *          phone number.</p>
 * @public
 */
export interface LinkedWhatsAppBusinessAccountIdMetaData {
  /**
   * <p>The name of your account.</p>
   * @public
   */
  accountName?: string | undefined;

  /**
   * <p>The registration status of the linked WhatsApp Business Account.</p>
   * @public
   */
  registrationStatus?: RegistrationStatus | undefined;

  /**
   * <p>The details for unregistered WhatsApp phone numbers.</p>
   * @public
   */
  unregisteredWhatsAppPhoneNumbers?: WhatsAppPhoneNumberDetail[] | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the WhatsApp Business Account ID.</p>
   * @public
   */
  wabaId?: string | undefined;
}

/**
 * <p>Contains the results of WhatsAppSignupCallback.</p>
 * @public
 */
export interface WhatsAppSignupCallbackResult {
  /**
   * <p>An Amazon Web Services access token generated by <code>WhatsAppSignupCallback</code> and used by <code>WhatsAppSetupFinalization</code>.</p>
   * @public
   */
  associateInProgressToken?: string | undefined;

  /**
   * <p>A LinkedWhatsAppBusinessAccountIdMetaData object map containing the details of any WhatsAppBusiness accounts that have incomplete setup.</p>
   * @public
   */
  linkedAccountsWithIncompleteSetup?: Record<string, LinkedWhatsAppBusinessAccountIdMetaData> | undefined;
}

/**
 * @public
 */
export interface AssociateWhatsAppBusinessAccountOutput {
  /**
   * <p>Contains your WhatsApp registration status.</p>
   * @public
   */
  signupCallbackResult?: WhatsAppSignupCallbackResult | undefined;

  /**
   * <p>The status code for the response.</p>
   * @public
   */
  statusCode?: number | undefined;

  /**
   * <p>The ID of the WhatsApp Business Account that was linked to your Amazon Web Services account.</p>
   * @public
   */
  linkedWhatsAppBusinessAccountId?: string | undefined;
}

/**
 * @public
 */
export interface CreateWhatsAppDatasetInput {
  /**
   * <p>The ID of the WhatsApp Business Account to create a dataset for, formatted as <code>waba-01234567890123456789012345678901</code>.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface CreateWhatsAppDatasetOutput {
  /**
   * <p>The Meta-generated dataset ID, a numeric string of 10 to 20 digits.</p>
   * @public
   */
  datasetId: string | undefined;
}

/**
 * @public
 */
export interface CreateWhatsAppFlowInput {
  /**
   * <p>The ID of the WhatsApp Business Account to associate with this Flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the Flow. Must be unique within the WhatsApp Business Account.</p>
   * @public
   */
  flowName: string | undefined;

  /**
   * <p>The categories that classify the business purpose of the Flow. At least one category is required.</p>
   * @public
   */
  categories: MetaFlowCategory[] | undefined;

  /**
   * <p>The Flow JSON definition that describes the screens, components, and logic of the Flow. Maximum size is 10 MB.</p>
   * @public
   */
  flowJson?: Uint8Array | undefined;

  /**
   * <p>Set to <code>true</code> to publish the Flow immediately after creation. Requires a valid <code>flowJson</code> that passes Meta's validation.</p>
   * @public
   */
  publish?: boolean | undefined;

  /**
   * <p>The ID of an existing Flow within the same WhatsApp Business Account to clone.</p>
   * @public
   */
  cloneFlowId?: string | undefined;

  /**
   * <p>The HTTPS endpoint that Meta calls for a data exchange Flow.</p>
   * @public
   */
  endpointUri?: string | undefined;
}

/**
 * @public
 */
export interface CreateWhatsAppFlowOutput {
  /**
   * <p>The unique identifier assigned to the Flow by Meta.</p>
   * @public
   */
  flowId?: string | undefined;

  /**
   * <p>A list of validation errors returned by Meta, if any. Validation errors must be resolved before the Flow can be published.</p>
   * @public
   */
  validationErrors?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateWhatsAppMessageTemplateInput {
  /**
   * <p>The complete template definition as a JSON blob.</p>
   * @public
   */
  templateDefinition: Uint8Array | undefined;

  /**
   * <p>The ID of the WhatsApp Business Account to associate with this template.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface CreateWhatsAppMessageTemplateOutput {
  /**
   * <p>The numeric ID assigned to the template by Meta.</p>
   * @public
   */
  metaTemplateId?: string | undefined;

  /**
   * <p>The status of the created template, such as PENDING or APPROVED..</p>
   * @public
   */
  templateStatus?: string | undefined;

  /**
   * <p>The category of the template, such as UTILITY or MARKETING.</p>
   * @public
   */
  category?: string | undefined;
}

/**
 * <p>Configuration options for customizing the body content of a template from Meta's library.</p>
 * @public
 */
export interface LibraryTemplateBodyInputs {
  /**
   * <p>When true, includes a contact number in the template body.</p>
   * @public
   */
  addContactNumber?: boolean | undefined;

  /**
   * <p>When true, includes a "learn more" link in the template body.</p>
   * @public
   */
  addLearnMoreLink?: boolean | undefined;

  /**
   * <p>When true, includes security recommendations in the template body.</p>
   * @public
   */
  addSecurityRecommendation?: boolean | undefined;

  /**
   * <p>When true, includes a package tracking link in the template body.</p>
   * @public
   */
  addTrackPackageLink?: boolean | undefined;

  /**
   * <p>The number of minutes until a verification code or OTP expires.</p>
   * @public
   */
  codeExpirationMinutes?: number | undefined;
}

/**
 * <p>Configuration options for customizing buttons in a template from Meta's library.</p>
 * @public
 */
export interface LibraryTemplateButtonInput {
  /**
   * <p>The type of button (for example, QUICK_REPLY, CALL, or URL).</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The phone number in E.164 format for CALL-type buttons.</p>
   * @public
   */
  phoneNumber?: string | undefined;

  /**
   * <p>The URL with dynamic parameters for URL-type buttons.</p>
   * @public
   */
  url?: Record<string, string> | undefined;

  /**
   * <p>The type of one-time password for OTP buttons.</p>
   * @public
   */
  otpType?: string | undefined;

  /**
   * <p>When true, indicates acceptance of zero-tap terms for the button.</p>
   * @public
   */
  zeroTapTermsAccepted?: boolean | undefined;

  /**
   * <p>List of supported applications for this button type.</p>
   * @public
   */
  supportedApps?: Record<string, string>[] | undefined;
}

/**
 * <p>Represents a template from Meta's library with customization options.</p>
 * @public
 */
export interface MetaLibraryTemplate {
  /**
   * <p>The name to assign to the template.</p>
   * @public
   */
  templateName: string | undefined;

  /**
   * <p>The name of the template in Meta's library.</p>
   * @public
   */
  libraryTemplateName: string | undefined;

  /**
   * <p>The category of the template (for example, UTILITY or MARKETING).</p>
   * @public
   */
  templateCategory: string | undefined;

  /**
   * <p>The language code for the template (for example, en_US).</p>
   * @public
   */
  templateLanguage: string | undefined;

  /**
   * <p>Button customizations for the template.</p>
   * @public
   */
  libraryTemplateButtonInputs?: LibraryTemplateButtonInput[] | undefined;

  /**
   * <p>Body text customizations for the template.</p>
   * @public
   */
  libraryTemplateBodyInputs?: LibraryTemplateBodyInputs | undefined;
}

/**
 * @public
 */
export interface CreateWhatsAppMessageTemplateFromLibraryInput {
  /**
   * <p>The template configuration from Meta's library, including customizations for buttons and body text.</p>
   * @public
   */
  metaLibraryTemplate: MetaLibraryTemplate | undefined;

  /**
   * <p>The ID of the WhatsApp Business Account to associate with this template.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface CreateWhatsAppMessageTemplateFromLibraryOutput {
  /**
   * <p>The numeric ID assigned to the template by Meta.</p>
   * @public
   */
  metaTemplateId?: string | undefined;

  /**
   * <p>The status of the created template (for example, PENDING or APPROVED).</p>
   * @public
   */
  templateStatus?: string | undefined;

  /**
   * <p>The category of the template (for example, UTILITY or MARKETING).</p>
   * @public
   */
  category?: string | undefined;
}

/**
 * <p>Contains information for the S3 bucket that contains media files.</p>
 * @public
 */
export interface S3File {
  /**
   * <p>The bucket name.</p>
   * @public
   */
  bucketName: string | undefined;

  /**
   * <p>The S3 key prefix that defines the storage location of your media files. The prefix works like a folder path in S3,
   *          and is combined with the WhatsApp mediaId to create the final file path.</p>
   *          <p>For example, if a media file's WhatsApp mediaId is <code>123.ogg</code>, and the key is <code>audio/example.ogg</code>,
   *          the final file path is <code>audio/example.ogg123.ogg</code>.</p>
   *          <p>For the same mediaId, a key of <code>audio/</code> results in the file path <code>audio/123.ogg</code>.</p>
   * @public
   */
  key: string | undefined;
}

/**
 * @public
 */
export interface CreateWhatsAppMessageTemplateMediaInput {
  /**
   * <p>The ID of the WhatsApp Business Account associated with this media upload.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>Contains information for the S3 bucket that contains media files.</p>
   * @public
   */
  sourceS3File?: S3File | undefined;
}

/**
 * @public
 */
export interface CreateWhatsAppMessageTemplateMediaOutput {
  /**
   * <p>The handle assigned to the uploaded media by Meta, used to reference the media in templates.</p>
   * @public
   */
  metaHeaderHandle?: string | undefined;
}

/**
 * @public
 */
export interface DeleteWhatsAppFlowInput {
  /**
   * <p>The ID of the WhatsApp Business Account associated with this Flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The unique identifier of the Flow to delete.</p>
   * @public
   */
  flowId: string | undefined;
}

/**
 * @public
 */
export interface DeleteWhatsAppFlowOutput {}

/**
 * @public
 */
export interface DeleteWhatsAppMessageMediaInput {
  /**
   * <p>The unique identifier of the media file to delete. Use the <code>mediaId</code> returned from <a href="https://console.aws.amazon.com/social-messaging/latest/APIReference/API_PostWhatsAppMessageMedia.html">PostWhatsAppMessageMedia</a>.</p>
   * @public
   */
  mediaId: string | undefined;

  /**
   * <p>The unique identifier of the originating phone number associated with the media. Phone
   *          number identifiers are formatted as
   *             <code>phone-number-id-01234567890123456789012345678901</code>. Use
   *          <a href="https://docs.aws.amazon.com/social-messaging/latest/APIReference/API_GetLinkedWhatsAppBusinessAccount.html">GetLinkedWhatsAppBusinessAccount</a> to find a phone number's
   *          id.</p>
   * @public
   */
  originationPhoneNumberId: string | undefined;
}

/**
 * @public
 */
export interface DeleteWhatsAppMessageMediaOutput {
  /**
   * <p>Success indicator for deleting the media file.</p>
   * @public
   */
  success?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteWhatsAppMessageTemplateInput {
  /**
   * <p>The numeric ID of the template assigned by Meta.</p>
   * @public
   */
  metaTemplateId?: string | undefined;

  /**
   * <p>If true, deletes all language versions of the template.</p>
   * @public
   */
  deleteAllLanguages?: boolean | undefined;

  /**
   * <p>The ID of the WhatsApp Business Account associated with this template.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the template to delete.</p>
   * @public
   */
  templateName: string | undefined;
}

/**
 * @public
 */
export interface DeleteWhatsAppMessageTemplateOutput {}

/**
 * @public
 */
export interface DeleteWhatsAppUsernameInput {
  /**
   * <p>The unique identifier of the phone number whose username to delete. The phone number identifiers are formatted as <code>phone-number-id-01234567890123456789012345678901</code>. Use <code>GetLinkedWhatsAppBusinessAccount</code> to find a phone number's ID.</p>
   * @public
   */
  originationPhoneNumberId: string | undefined;
}

/**
 * @public
 */
export interface DeleteWhatsAppUsernameOutput {}

/**
 * @public
 */
export interface DeprecateWhatsAppFlowInput {
  /**
   * <p>The ID of the WhatsApp Business Account associated with this Flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The unique identifier of the Flow to deprecate.</p>
   * @public
   */
  flowId: string | undefined;
}

/**
 * @public
 */
export interface DeprecateWhatsAppFlowOutput {}

/**
 * @public
 */
export interface DisassociateWhatsAppBusinessAccountInput {
  /**
   * <p>The unique identifier of your WhatsApp Business Account. WABA identifiers are formatted as
   *          <code>waba-01234567890123456789012345678901</code>. Use
   *          <a href="https://docs.aws.amazon.com/social-messaging/latest/APIReference/API_ListLinkedWhatsAppBusinessAccounts.html">ListLinkedWhatsAppBusinessAccounts</a> to list all WABAs
   *          and their details.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DisassociateWhatsAppBusinessAccountOutput {}

/**
 * @public
 */
export interface GetLinkedWhatsAppBusinessAccountInput {
  /**
   * <p>The unique identifier, from Amazon Web Services, of the linked WhatsApp Business
   *          Account. WABA identifiers are formatted as
   *          <code>waba-01234567890123456789012345678901</code>. Use
   *          <a href="https://docs.aws.amazon.com/social-messaging/latest/APIReference/API_ListLinkedWhatsAppBusinessAccounts.html">ListLinkedWhatsAppBusinessAccounts</a> to list all WABAs and their details.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>The details of a linked phone number.</p>
 * @public
 */
export interface WhatsAppPhoneNumberSummary {
  /**
   * <p>The full Amazon Resource Name (ARN) for the phone number.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The phone number associated with the Linked WhatsApp Business Account.</p>
   * @public
   */
  phoneNumber: string | undefined;

  /**
   * <p>The phone number ID. Phone number identifiers are formatted as <code>phone-number-id-01234567890123456789012345678901</code>. </p>
   * @public
   */
  phoneNumberId: string | undefined;

  /**
   * <p>The phone number ID from Meta.</p>
   * @public
   */
  metaPhoneNumberId: string | undefined;

  /**
   * <p>The display name for this phone number.</p>
   * @public
   */
  displayPhoneNumberName: string | undefined;

  /**
   * <p>The phone number that appears in the recipients display.</p>
   * @public
   */
  displayPhoneNumber: string | undefined;

  /**
   * <p>The quality rating of the phone number. This is from Meta.</p>
   * @public
   */
  qualityRating: string | undefined;

  /**
   * <p>The geographic region where the WhatsApp phone number's data is stored and processed.</p>
   * @public
   */
  dataLocalizationRegion?: string | undefined;
}

/**
 * <p>The details of your linked WhatsApp Business Account.</p>
 * @public
 */
export interface LinkedWhatsAppBusinessAccount {
  /**
   * <p>The ARN of the linked WhatsApp Business Account.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the linked WhatsApp Business Account, formatted as <code>waba-01234567890123456789012345678901</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The WhatsApp Business Account ID from meta.</p>
   * @public
   */
  wabaId: string | undefined;

  /**
   * <p>The registration status of the linked WhatsApp Business Account.</p>
   * @public
   */
  registrationStatus: RegistrationStatus | undefined;

  /**
   * <p>The date the WhatsApp Business Account was linked.</p>
   * @public
   */
  linkDate: Date | undefined;

  /**
   * <p>The name of the linked WhatsApp Business Account.</p>
   * @public
   */
  wabaName: string | undefined;

  /**
   * <p>The event destinations for the linked WhatsApp Business Account.</p>
   * @public
   */
  eventDestinations: WhatsAppBusinessAccountEventDestination[] | undefined;

  /**
   * <p>The onboarding status for the Marketing Messages API. This value is fetched from Meta and indicates whether the WhatsApp Business Account is onboarded for Meta's Marketing Messages API.</p>
   * @public
   */
  marketingMessagesOnboardingStatus?: string | undefined;

  /**
   * <p>The Direct Send enforcement status for the WhatsApp Business Account. Enforcement applies when an account repeatedly sends messages in a category that does not match the content. This field is not present when no enforcement is active.</p>
   * @public
   */
  directSendEnforcementStatus?: string | undefined;

  /**
   * <p>The time when the current Direct Send enforcement is expected to lift. This field is not present for permanent enforcement or when no enforcement is active.</p>
   * @public
   */
  directSendEnforcementStatusExpiresAt?: Date | undefined;

  /**
   * <p>The Meta Conversions API dataset ID associated with this WhatsApp Business Account. This value is a numeric string of 10 to 20 digits. This field is not present when no dataset has been created for this account.</p>
   * @public
   */
  datasetId?: string | undefined;

  /**
   * <p>The phone numbers associated with the Linked WhatsApp Business Account.</p>
   * @public
   */
  phoneNumbers: WhatsAppPhoneNumberSummary[] | undefined;
}

/**
 * @public
 */
export interface GetLinkedWhatsAppBusinessAccountOutput {
  /**
   * <p>The details of the linked WhatsApp Business Account.</p>
   * @public
   */
  account?: LinkedWhatsAppBusinessAccount | undefined;
}

/**
 * @public
 */
export interface GetLinkedWhatsAppBusinessAccountPhoneNumberInput {
  /**
   * <p>The unique identifier of the phone number. Phone number
   *          identifiers are formatted as <code>phone-number-id-01234567890123456789012345678901</code>.
   *          Use <a href="https://docs.aws.amazon.com/social-messaging/latest/APIReference/API_GetLinkedWhatsAppBusinessAccount.html">GetLinkedWhatsAppBusinessAccount</a>
   *          to find a phone number's id.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>A time of day, expressed as an hour and minute.</p>
 * @public
 */
export interface WhatsAppTimeOfDay {
  /**
   * <p>The hour of the day, from 0 to 23.</p>
   * @public
   */
  hours: number | undefined;

  /**
   * <p>The minute of the hour, from 0 to 59.</p>
   * @public
   */
  minutes: number | undefined;
}

/**
 * <p>A date-specific override to the weekly operating hours, such as a holiday.</p>
 * @public
 */
export interface WhatsAppHolidayScheduleEntry {
  /**
   * <p>The date that the override applies to, in ISO 8601 format (<code>YYYY-MM-DD</code>).</p>
   * @public
   */
  date: string | undefined;

  /**
   * <p>The time of day when the business begins accepting calls on the override date.</p>
   * @public
   */
  startTime: WhatsAppTimeOfDay | undefined;

  /**
   * <p>The time of day when the business stops accepting calls on the override date.</p>
   * @public
   */
  endTime: WhatsAppTimeOfDay | undefined;
}

/**
 * <p>A single entry in a weekly calling schedule, defining the open and close times for one day of the week.</p>
 * @public
 */
export interface WhatsAppWeeklyOperatingHoursEntry {
  /**
   * <p>The day of the week that the entry applies to.</p>
   * @public
   */
  dayOfWeek: WhatsAppDayOfWeek | undefined;

  /**
   * <p>The time of day when the business begins accepting calls.</p>
   * @public
   */
  openTime: WhatsAppTimeOfDay | undefined;

  /**
   * <p>The time of day when the business stops accepting calls.</p>
   * @public
   */
  closeTime: WhatsAppTimeOfDay | undefined;
}

/**
 * <p>The operating hours during which a business phone number accepts WhatsApp calls, including the time zone, weekly schedule, and any holiday overrides.</p>
 * @public
 */
export interface WhatsAppCallHours {
  /**
   * <p>Specifies whether call hours are enforced. When disabled, the business accepts calls at any time.</p>
   * @public
   */
  enabled: boolean | undefined;

  /**
   * <p>The IANA time zone in which the operating hours are interpreted, such as <code>America/New_York</code>.</p>
   * @public
   */
  timezone: string | undefined;

  /**
   * <p>The weekly schedule of hours during which the business accepts calls.</p>
   * @public
   */
  weeklyOperatingHours: WhatsAppWeeklyOperatingHoursEntry[] | undefined;

  /**
   * <p>Date-specific overrides to the weekly operating hours, such as holidays.</p>
   * @public
   */
  holidaySchedule?: WhatsAppHolidayScheduleEntry[] | undefined;
}

/**
 * <p>The calling configuration for a WhatsApp business phone number.</p>
 * @public
 */
export interface WhatsAppCallSettings {
  /**
   * <p>Specifies whether calling is enabled for the phone number.</p>
   * @public
   */
  callEnabled: boolean | undefined;

  /**
   * <p>The hours during which the business accepts calls on the phone number.</p>
   * @public
   */
  callHours?: WhatsAppCallHours | undefined;

  /**
   * <p>The visibility setting for the call icon shown to end users in WhatsApp.</p>
   * @public
   */
  callIconVisibility?: string | undefined;

  /**
   * <p>The callback permission status for the phone number.</p>
   * @public
   */
  callbackPermissionStatus?: string | undefined;
}

/**
 * @public
 */
export interface GetLinkedWhatsAppBusinessAccountPhoneNumberOutput {
  /**
   * <p>The details of your WhatsApp phone number.</p>
   * @public
   */
  phoneNumber?: WhatsAppPhoneNumberDetail | undefined;

  /**
   * <p>The WABA identifier linked to the phone number, formatted as
   *          <code>waba-01234567890123456789012345678901</code>.</p>
   * @public
   */
  linkedWhatsAppBusinessAccountId?: string | undefined;

  /**
   * <p>The calling settings configured for the phone number. This value is absent when calling is not configured.</p>
   * @public
   */
  callSettings?: WhatsAppCallSettings | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppBusinessPublicKeyInput {
  /**
   * <p>The unique identifier of the phone number whose business public key to retrieve.</p>
   * @public
   */
  originationPhoneNumberId: string | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppBusinessPublicKeyOutput {
  /**
   * <p>The stored PEM-encoded 2048-bit RSA public key.</p>
   * @public
   */
  businessPublicKey?: string | undefined;

  /**
   * <p>The signature status of the stored business public key. Valid values are VALID and MISMATCH.</p>
   * @public
   */
  businessPublicKeySignatureStatus?: string | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppCallPermissionInput {
  /**
   * <p>The unique identifier of the business phone number for which to retrieve the calling permission. The phone number identifiers are formatted as <code>phone-number-id-01234567890123456789012345678901</code>.</p>
   * @public
   */
  originationPhoneNumberId: string | undefined;

  /**
   * <p>The end user's phone number, in E.164 format, for which to retrieve the calling permission.</p>
   * @public
   */
  destinationPhoneNumber?: string | undefined;

  /**
   * <p>The business-scoped user identifier (BSUID) of the end user for which to retrieve the calling permission.</p>
   * @public
   */
  endUserBsuid?: string | undefined;
}

/**
 * <p>A time-bound restriction on a calling action, such as the number of calls allowed within a time period.</p>
 * @public
 */
export interface WhatsAppCallPermissionLimit {
  /**
   * <p>The time period over which the limit applies, as an ISO 8601 duration.</p>
   * @public
   */
  timePeriod: string | undefined;

  /**
   * <p>The maximum number of times the action is allowed within the time period.</p>
   * @public
   */
  maxAllowed: number | undefined;

  /**
   * <p>The number of times the action has been used within the current time period.</p>
   * @public
   */
  currentUsage: number | undefined;

  /**
   * <p>The time when the limit resets. This value is present only when the current usage has reached the maximum allowed.</p>
   * @public
   */
  limitExpirationTime?: Date | undefined;
}

/**
 * <p>Describes a single calling action the business can take with an end user, including whether the action is currently allowed and any limits that apply to it. Returned as an item in the actions list from <code>GetWhatsAppCallPermission</code>.</p>
 * @public
 */
export interface WhatsAppCallPermissionAction {
  /**
   * <p>The name of the calling action.</p>
   * @public
   */
  actionName: string | undefined;

  /**
   * <p>Specifies whether the business can currently perform the action.</p>
   * @public
   */
  canPerformAction: boolean | undefined;

  /**
   * <p>The time-bound limits that apply to the action.</p>
   * @public
   */
  limits: WhatsAppCallPermissionLimit[] | undefined;
}

/**
 * <p>The current calling permission state for a business phone number and a specific WhatsApp end user.</p>
 * @public
 */
export interface WhatsAppCallPermission {
  /**
   * <p>The permission status for the end user.</p>
   * @public
   */
  status: string | undefined;

  /**
   * <p>The time when a temporary permission expires. This value is absent for permanent permissions and when there is no permission.</p>
   * @public
   */
  expirationTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppCallPermissionOutput {
  /**
   * <p>The current calling permission state for the end user.</p>
   * @public
   */
  permission: WhatsAppCallPermission | undefined;

  /**
   * <p>The calling actions the business can take with the end user, and any limits that apply to each action.</p>
   * @public
   */
  actions: WhatsAppCallPermissionAction[] | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppFlowInput {
  /**
   * <p>The ID of the WhatsApp Business Account associated with this Flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The unique identifier of the Flow to retrieve.</p>
   * @public
   */
  flowId: string | undefined;
}

/**
 * <p>Contains the Meta application metadata associated with a WhatsApp Flow.</p>
 * @public
 */
export interface MetaFlowApplicationInfo {
  /**
   * <p>The URL link for the Meta application.</p>
   * @public
   */
  link?: string | undefined;

  /**
   * <p>The name of the Meta application.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The unique identifier of the Meta application.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>Represents a single entity in the health status check for a WhatsApp Flow.</p>
 * @public
 */
export interface MetaFlowHealthEntity {
  /**
   * <p>The type of entity (for example, FLOW, WABA, BUSINESS, or APP).</p>
   * @public
   */
  entityType: string | undefined;

  /**
   * <p>The unique identifier of the entity.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The messaging availability status for this entity (for example, AVAILABLE, LIMITED, or BLOCKED).</p>
   * @public
   */
  canSendMessage: string | undefined;
}

/**
 * <p>Contains the overall health status and per-entity breakdown for a WhatsApp Flow.</p>
 * @public
 */
export interface MetaFlowHealthStatus {
  /**
   * <p>The overall messaging availability status (for example, AVAILABLE, LIMITED, or BLOCKED).</p>
   * @public
   */
  canSendMessage: string | undefined;

  /**
   * <p>A list of health status entities with per-entity availability information.</p>
   * @public
   */
  entities?: MetaFlowHealthEntity[] | undefined;
}

/**
 * <p>Contains the preview URL for testing a WhatsApp Flow and its expiration timestamp.</p>
 * @public
 */
export interface MetaFlowPreviewInfo {
  /**
   * <p>The web URL for previewing the Flow. Can be shared with stakeholders for review.</p>
   * @public
   */
  previewUrl: string | undefined;

  /**
   * <p>The timestamp when the preview URL expires.</p>
   * @public
   */
  expiresAt: string | undefined;
}

/**
 * <p>Contains WhatsApp Business Account metadata associated with a Flow, as returned by Meta.</p>
 * @public
 */
export interface MetaFlowWhatsAppBusinessAccountInfo {
  /**
   * <p>The WhatsApp Business Account ID from Meta.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the WhatsApp Business Account.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The currency code for the WhatsApp Business Account (for example, USD).</p>
   * @public
   */
  currency?: string | undefined;

  /**
   * <p>The timezone ID for the WhatsApp Business Account.</p>
   * @public
   */
  timezoneId?: string | undefined;

  /**
   * <p>The message template namespace for the WhatsApp Business Account.</p>
   * @public
   */
  messageTemplateNamespace?: string | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppFlowOutput {
  /**
   * <p>The unique identifier of the Flow.</p>
   * @public
   */
  flowId: string | undefined;

  /**
   * <p>The name of the Flow.</p>
   * @public
   */
  flowName: string | undefined;

  /**
   * <p>The lifecycle status of the Flow. Valid values are DRAFT, PUBLISHED, DEPRECATED, BLOCKED, and THROTTLED.</p>
   * @public
   */
  flowStatus: string | undefined;

  /**
   * <p>The categories that classify the business purpose of the Flow.</p>
   * @public
   */
  categories?: MetaFlowCategory[] | undefined;

  /**
   * <p>A list of validation errors from Meta, if any.</p>
   * @public
   */
  validationErrors?: string[] | undefined;

  /**
   * <p>The version of the Flow JSON schema used by this Flow (for example, 7.3).</p>
   * @public
   */
  jsonVersion?: string | undefined;

  /**
   * <p>The data API version for data exchange endpoint Flows.</p>
   * @public
   */
  dataApiVersion?: string | undefined;

  /**
   * <p>The HTTPS endpoint that Meta calls for a data exchange Flow.</p>
   * @public
   */
  endpointUri?: string | undefined;

  /**
   * <p>The preview URL and its expiration timestamp for testing the Flow.</p>
   * @public
   */
  preview?: MetaFlowPreviewInfo | undefined;

  /**
   * <p>The WhatsApp Business Account information from Meta associated with this Flow.</p>
   * @public
   */
  whatsAppBusinessAccount?: MetaFlowWhatsAppBusinessAccountInfo | undefined;

  /**
   * <p>The Meta application information associated with this Flow.</p>
   * @public
   */
  application?: MetaFlowApplicationInfo | undefined;

  /**
   * <p>The health status information for this Flow from Meta.</p>
   * @public
   */
  healthStatus?: MetaFlowHealthStatus | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppFlowPreviewInput {
  /**
   * <p>The ID of the WhatsApp Business Account associated with this Flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The unique identifier of the Flow to preview.</p>
   * @public
   */
  flowId: string | undefined;

  /**
   * <p>Set to <code>true</code> to force generation of a new preview URL. Use this if the previous URL has been compromised or you want a fresh expiration period.</p>
   * @public
   */
  invalidate?: boolean | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppFlowPreviewOutput {
  /**
   * <p>The unique identifier of the Flow.</p>
   * @public
   */
  flowId: string | undefined;

  /**
   * <p>The preview URL and its expiration timestamp.</p>
   * @public
   */
  preview: MetaFlowPreviewInfo | undefined;
}

/**
 * <p>You can use presigned URLs to grant time-limited access to objects in Amazon S3 without updating your bucket policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html">Working with presigned URLs</a> in the <i>Amazon S3
 *          User Guide</i>.</p>
 * @public
 */
export interface S3PresignedUrl {
  /**
   * <p>The presign url to the object.</p>
   * @public
   */
  url: string | undefined;

  /**
   * <p>A map of headers and their values. You must specify the <code>Content-Type</code> header when using <code>PostWhatsAppMessageMedia</code>. For a list of common headers, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/RESTCommonRequestHeaders.html">Common Request Headers</a> in the <i>Amazon S3
   *          API Reference</i>
   *          </p>
   * @public
   */
  headers: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppMessageMediaInput {
  /**
   * <p>The unique identifier for the media file.</p>
   * @public
   */
  mediaId: string | undefined;

  /**
   * <p>The unique identifier of the originating phone number for the WhatsApp message media.
   *          The phone number identifiers are formatted as
   *             <code>phone-number-id-01234567890123456789012345678901</code>. Use
   *          <a href="https://docs.aws.amazon.com/social-messaging/latest/APIReference/API_GetLinkedWhatsAppBusinessAccount.html">GetLinkedWhatsAppBusinessAccount</a> to find a phone number's
   *          id.</p>
   * @public
   */
  originationPhoneNumberId: string | undefined;

  /**
   * <p>Set to <code>True</code> to get only the metadata for the file.</p>
   * @public
   */
  metadataOnly?: boolean | undefined;

  /**
   * <p>The presign url of the media file.</p>
   * @public
   */
  destinationS3PresignedUrl?: S3PresignedUrl | undefined;

  /**
   * <p>The <code>bucketName</code> and <code>key</code> of the S3 media file.</p>
   * @public
   */
  destinationS3File?: S3File | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppMessageMediaOutput {
  /**
   * <p>The MIME type of the media.</p>
   * @public
   */
  mimeType?: string | undefined;

  /**
   * <p>The size of the media file, in KB.</p>
   * @public
   */
  fileSize?: number | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppMessageTemplateInput {
  /**
   * <p>The numeric ID of the template assigned by Meta.</p>
   * @public
   */
  metaTemplateId?: string | undefined;

  /**
   * <p>The ID of the WhatsApp Business Account associated with this template.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The name of the message template. Use together with <code>templateLanguageCode</code> as an alternative to <code>metaTemplateId</code> to identify a template.</p>
   * @public
   */
  templateName?: string | undefined;

  /**
   * <p>The language code of the message template (for example, <code>en</code> or <code>en_US</code>). Use together with <code>templateName</code> as an alternative to <code>metaTemplateId</code> to identify a template.</p>
   * @public
   */
  templateLanguageCode?: string | undefined;
}

/**
 * @public
 */
export interface GetWhatsAppMessageTemplateOutput {
  /**
   * <p>The complete template definition as a JSON string (maximum 6000 characters).</p>
   * @public
   */
  template?: string | undefined;
}

/**
 * <p>Defines a button in a template from Meta's library.</p>
 * @public
 */
export interface LibraryTemplateButtonList {
  /**
   * <p>The type of button (for example, QUICK_REPLY, CALL, or URL).</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>The text displayed on the button (maximum 40 characters).</p>
   * @public
   */
  text?: string | undefined;

  /**
   * <p>The phone number in E.164 format for CALL-type buttons.</p>
   * @public
   */
  phoneNumber?: string | undefined;

  /**
   * <p>The URL for URL-type buttons.</p>
   * @public
   */
  url?: string | undefined;

  /**
   * <p>The type of one-time password for OTP buttons.</p>
   * @public
   */
  otpType?: string | undefined;

  /**
   * <p>When true, indicates acceptance of zero-tap terms for the button.</p>
   * @public
   */
  zeroTapTermsAccepted?: boolean | undefined;

  /**
   * <p>List of supported applications for this button type.</p>
   * @public
   */
  supportedApps?: Record<string, string>[] | undefined;
}

/**
 * @public
 */
export interface ListLinkedWhatsAppBusinessAccountsInput {
  /**
   * <p>The next token for pagination.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>The details of a linked WhatsApp Business Account.</p>
 * @public
 */
export interface LinkedWhatsAppBusinessAccountSummary {
  /**
   * <p>The ARN of the linked WhatsApp Business Account.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ID of the linked WhatsApp Business Account, formatted as <code>waba-01234567890123456789012345678901</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The WhatsApp Business Account ID provided by Meta.</p>
   * @public
   */
  wabaId: string | undefined;

  /**
   * <p>The registration status of the linked WhatsApp Business Account.</p>
   * @public
   */
  registrationStatus: RegistrationStatus | undefined;

  /**
   * <p>The date the WhatsApp Business Account was linked.</p>
   * @public
   */
  linkDate: Date | undefined;

  /**
   * <p>The name of the linked WhatsApp Business Account.</p>
   * @public
   */
  wabaName: string | undefined;

  /**
   * <p>The event destinations for the linked WhatsApp Business Account.</p>
   * @public
   */
  eventDestinations: WhatsAppBusinessAccountEventDestination[] | undefined;

  /**
   * <p>The onboarding status for the Marketing Messages API. This value is fetched from Meta and indicates whether the WhatsApp Business Account is onboarded for Meta's Marketing Messages API.</p>
   * @public
   */
  marketingMessagesOnboardingStatus?: string | undefined;

  /**
   * <p>The Direct Send enforcement status for the WhatsApp Business Account. Enforcement applies when an account repeatedly sends messages in a category that does not match the content. This field is not present when no enforcement is active.</p>
   * @public
   */
  directSendEnforcementStatus?: string | undefined;

  /**
   * <p>The time when the current Direct Send enforcement is expected to lift. This field is not present for permanent enforcement or when no enforcement is active.</p>
   * @public
   */
  directSendEnforcementStatusExpiresAt?: Date | undefined;

  /**
   * <p>The Meta Conversions API dataset ID associated with this WhatsApp Business Account. This value is a numeric string of 10 to 20 digits. This field is not present when no dataset has been created for this account.</p>
   * @public
   */
  datasetId?: string | undefined;
}

/**
 * @public
 */
export interface ListLinkedWhatsAppBusinessAccountsOutput {
  /**
   * <p>A list of WhatsApp Business Accounts linked to your Amazon Web Services account.</p>
   * @public
   */
  linkedAccounts?: LinkedWhatsAppBusinessAccountSummary[] | undefined;

  /**
   * <p>The next token for pagination.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListWhatsAppFlowAssetsInput {
  /**
   * <p>The ID of the WhatsApp Business Account associated with this Flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The unique identifier of the Flow whose assets to list.</p>
   * @public
   */
  flowId: string | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return per page.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Represents a single asset file associated with a WhatsApp Flow, including a presigned download URL.</p>
 * @public
 */
export interface MetaFlowAsset {
  /**
   * <p>The filename of the asset (for example, flow.json).</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The type of asset. Currently the only supported value is FLOW_JSON.</p>
   * @public
   */
  assetType: string | undefined;

  /**
   * <p>A presigned URL from Meta for downloading the asset. The URL expires after a short period.</p>
   * @public
   */
  downloadUrl: string | undefined;
}

/**
 * @public
 */
export interface ListWhatsAppFlowAssetsOutput {
  /**
   * <p>A list of Flow assets with download URLs.</p>
   * @public
   */
  flowAssets: MetaFlowAsset[] | undefined;

  /**
   * <p>The token to retrieve the next page of results, if any.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListWhatsAppFlowsInput {
  /**
   * <p>The ID of the WhatsApp Business Account to list Flows for.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return per page.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Contains summary information about a WhatsApp Flow, including its ID, name, status, and categories.</p>
 * @public
 */
export interface MetaFlowSummary {
  /**
   * <p>The unique identifier of the Flow assigned by Meta.</p>
   * @public
   */
  flowId: string | undefined;

  /**
   * <p>The name of the Flow.</p>
   * @public
   */
  flowName: string | undefined;

  /**
   * <p>The lifecycle status of the Flow (DRAFT, PUBLISHED, DEPRECATED, BLOCKED, or THROTTLED).</p>
   * @public
   */
  flowStatus: string | undefined;

  /**
   * <p>The categories that classify the business purpose of the Flow.</p>
   * @public
   */
  flowCategories: MetaFlowCategory[] | undefined;

  /**
   * <p>A list of validation errors from Meta, if any.</p>
   * @public
   */
  validationErrors: string[] | undefined;
}

/**
 * @public
 */
export interface ListWhatsAppFlowsOutput {
  /**
   * <p>A list of Flow summaries.</p>
   * @public
   */
  flows: MetaFlowSummary[] | undefined;

  /**
   * <p>The token to retrieve the next page of results, if any.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListWhatsAppMessageTemplatesInput {
  /**
   * <p>The ID of the WhatsApp Business Account to list templates for.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return per page (1-100).</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Provides a summary of a WhatsApp message template's key attributes.</p>
 * @public
 */
export interface TemplateSummary {
  /**
   * <p>The name of the template.</p>
   * @public
   */
  templateName?: string | undefined;

  /**
   * <p>The numeric ID assigned to the template by Meta.</p>
   * @public
   */
  metaTemplateId?: string | undefined;

  /**
   * <p>The current status of the template (for example, APPROVED, PENDING, or REJECTED).</p>
   * @public
   */
  templateStatus?: string | undefined;

  /**
   * <p>The quality score assigned to the template by Meta.</p>
   * @public
   */
  templateQualityScore?: string | undefined;

  /**
   * <p>The language code of the template (for example, en_US).</p>
   * @public
   */
  templateLanguage?: string | undefined;

  /**
   * <p>The category of the template (for example, UTILITY or MARKETING).</p>
   * @public
   */
  templateCategory?: string | undefined;

  /**
   * <p>The source of the template. A value of AUTO_GENERATED indicates that the template was created automatically from a message that you sent. This field is not present for templates that you created manually.</p>
   * @public
   */
  templateSource?: string | undefined;

  /**
   * <p>The category that the template content actually belongs to, when it differs from the template's current category. This field is present only when the template has been flagged as miscategorized.</p>
   * @public
   */
  correctCategory?: string | undefined;
}

/**
 * @public
 */
export interface ListWhatsAppMessageTemplatesOutput {
  /**
   * <p>A list of template summaries.</p>
   * @public
   */
  templates?: TemplateSummary[] | undefined;

  /**
   * <p>The token to retrieve the next page of results, if any.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListWhatsAppTemplateLibraryInput {
  /**
   * <p>The token for the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return per page (1-100).</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The ID of the WhatsApp Business Account to list library templates for.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>Map of filters to apply (searchKey, topic, usecase, industry, language).</p>
   * @public
   */
  filters?: Record<string, string> | undefined;
}

/**
 * <p>Defines the complete structure and content of a template in Meta's library.</p>
 * @public
 */
export interface MetaLibraryTemplateDefinition {
  /**
   * <p>The name of the template.</p>
   * @public
   */
  templateName?: string | undefined;

  /**
   * <p>The language code for the template (for example, en_US).</p>
   * @public
   */
  templateLanguage?: string | undefined;

  /**
   * <p>The category of the template (for example, UTILITY or MARKETING).</p>
   * @public
   */
  templateCategory?: string | undefined;

  /**
   * <p>The topic or subject matter of the template.</p>
   * @public
   */
  templateTopic?: string | undefined;

  /**
   * <p>The intended use case for the template.</p>
   * @public
   */
  templateUseCase?: string | undefined;

  /**
   * <p>The industries the template is designed for.</p>
   * @public
   */
  templateIndustry?: string[] | undefined;

  /**
   * <p>The header text of the template.</p>
   * @public
   */
  templateHeader?: string | undefined;

  /**
   * <p>The body text of the template.</p>
   * @public
   */
  templateBody?: string | undefined;

  /**
   * <p>The buttons included in the template.</p>
   * @public
   */
  templateButtons?: LibraryTemplateButtonList[] | undefined;

  /**
   * <p>The ID of the template in Meta's library.</p>
   * @public
   */
  templateId?: string | undefined;

  /**
   * <p>Example parameter values for the template body, used to demonstrate how dynamic content appears in the template.</p>
   * @public
   */
  templateBodyExampleParams?: string[] | undefined;
}

/**
 * @public
 */
export interface ListWhatsAppTemplateLibraryOutput {
  /**
   * <p>A list of templates from Meta's library.</p>
   * @public
   */
  metaLibraryTemplates?: MetaLibraryTemplateDefinition[] | undefined;

  /**
   * <p>The token to retrieve the next page of results, if any.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface PublishWhatsAppFlowInput {
  /**
   * <p>The ID of the WhatsApp Business Account associated with this Flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The unique identifier of the Flow to publish.</p>
   * @public
   */
  flowId: string | undefined;
}

/**
 * @public
 */
export interface PublishWhatsAppFlowOutput {}

/**
 * @public
 */
export interface PutWhatsAppBusinessAccountEventDestinationsInput {
  /**
   * <p>The unique identifier of your WhatsApp Business Account. WABA identifiers are formatted as
   *          <code>waba-01234567890123456789012345678901</code>. Use
   *          <a href="https://docs.aws.amazon.com/social-messaging/latest/APIReference/API_ListLinkedWhatsAppBusinessAccounts.html">ListLinkedWhatsAppBusinessAccounts</a> to list all WABAs and their details.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>An array of <code>WhatsAppBusinessAccountEventDestination</code> event destinations.</p>
   * @public
   */
  eventDestinations: WhatsAppBusinessAccountEventDestination[] | undefined;
}

/**
 * @public
 */
export interface PutWhatsAppBusinessAccountEventDestinationsOutput {}

/**
 * @public
 */
export interface SendWhatsAppConversionEventInput {
  /**
   * <p>The ID of the WhatsApp Business Account associated with the dataset, formatted as <code>waba-01234567890123456789012345678901</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Meta-generated dataset ID to send the event to.</p>
   * @public
   */
  datasetId: string | undefined;

  /**
   * <p>The raw Meta Conversions API event payload as a JSON blob. See <a href="https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event">Meta's server event parameters</a> for the supported format.</p>
   * @public
   */
  eventData: Uint8Array | undefined;
}

/**
 * @public
 */
export interface SendWhatsAppConversionEventOutput {
  /**
   * <p>The unique identifier for the conversion event request.</p>
   * @public
   */
  requestId: string | undefined;
}

/**
 * @public
 */
export interface UpdateWhatsAppFlowInput {
  /**
   * <p>The ID of the WhatsApp Business Account associated with this Flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The unique identifier of the Flow to update.</p>
   * @public
   */
  flowId: string | undefined;

  /**
   * <p>The updated name for the Flow.</p>
   * @public
   */
  flowName?: string | undefined;

  /**
   * <p>The updated categories for the Flow.</p>
   * @public
   */
  categories?: MetaFlowCategory[] | undefined;

  /**
   * <p>The updated HTTPS endpoint for a data exchange Flow.</p>
   * @public
   */
  endpointUri?: string | undefined;

  /**
   * <p>The ID of the Meta application to attach to the Flow.</p>
   * @public
   */
  metaAppId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateWhatsAppFlowOutput {}

/**
 * @public
 */
export interface UpdateWhatsAppFlowAssetsInput {
  /**
   * <p>The ID of the WhatsApp Business Account associated with this Flow.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The unique identifier of the Flow whose assets to update.</p>
   * @public
   */
  flowId: string | undefined;

  /**
   * <p>The updated Flow JSON definition. Maximum size is 10 MB.</p>
   * @public
   */
  flowJson: Uint8Array | undefined;
}

/**
 * @public
 */
export interface UpdateWhatsAppFlowAssetsOutput {
  /**
   * <p>A list of validation errors returned by Meta, if any. Validation errors must be resolved before the Flow can be published.</p>
   * @public
   */
  validationErrors?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateWhatsAppMessageTemplateInput {
  /**
   * <p>The ID of the WhatsApp Business Account associated with this template.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The numeric ID of the template assigned by Meta.</p>
   * @public
   */
  metaTemplateId?: string | undefined;

  /**
   * <p>The name of the message template. Use together with <code>templateLanguageCode</code> as an alternative to <code>metaTemplateId</code> to identify a template.</p>
   * @public
   */
  templateName?: string | undefined;

  /**
   * <p>The language code of the message template (for example, <code>en</code> or <code>en_US</code>). Use together with <code>templateName</code> as an alternative to <code>metaTemplateId</code> to identify a template.</p>
   * @public
   */
  templateLanguageCode?: string | undefined;

  /**
   * <p>The format specification for parameters in the template, this can be either 'named' or 'positional'.</p>
   * @public
   */
  parameterFormat?: string | undefined;

  /**
   * <p>The new category for the template (for example, UTILITY or MARKETING).</p>
   * @public
   */
  templateCategory?: string | undefined;

  /**
   * <p>The updated components of the template as a JSON blob (maximum 3000 characters).</p>
   * @public
   */
  templateComponents?: Uint8Array | undefined;

  /**
   * <p>When true, disables click tracking for call-to-action URL buttons in the template.</p>
   * @public
   */
  ctaUrlLinkTrackingOptedOut?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateWhatsAppMessageTemplateOutput {}

/**
 * @public
 */
export interface ListWhatsAppUsernameSuggestionsInput {
  /**
   * <p>The unique identifier of the phone number to list username suggestions for. The phone number identifiers are formatted as <code>phone-number-id-01234567890123456789012345678901</code>. Use <code>GetLinkedWhatsAppBusinessAccount</code> to find a phone number's ID.</p>
   * @public
   */
  originationPhoneNumberId: string | undefined;
}

/**
 * @public
 */
export interface ListWhatsAppUsernameSuggestionsOutput {
  /**
   * <p>The usernames that Meta reserved for the business portfolio. The list is empty when there are none.</p>
   * @public
   */
  metaUsernameSuggestions: string[] | undefined;
}

/**
 * @public
 */
export interface PostWhatsAppMessageMediaInput {
  /**
   * <p>The ID of the phone number to associate with the WhatsApp media file. The phone number
   *          identifiers are formatted as <code>phone-number-id-01234567890123456789012345678901</code>.
   *          Use <a href="https://docs.aws.amazon.com/social-messaging/latest/APIReference/API_GetLinkedWhatsAppBusinessAccount.html">GetLinkedWhatsAppBusinessAccount</a>
   *          to find a phone number's id.</p>
   * @public
   */
  originationPhoneNumberId: string | undefined;

  /**
   * <p>The source presign url of the media file.</p>
   * @public
   */
  sourceS3PresignedUrl?: S3PresignedUrl | undefined;

  /**
   * <p>The source S3 url for the media file.</p>
   * @public
   */
  sourceS3File?: S3File | undefined;
}

/**
 * @public
 */
export interface PostWhatsAppMessageMediaOutput {
  /**
   * <p>The unique identifier of the posted WhatsApp message.</p>
   * @public
   */
  mediaId?: string | undefined;
}

/**
 * @public
 */
export interface PutWhatsAppBusinessPublicKeyInput {
  /**
   * <p>The unique identifier of the phone number to associate with the business public key.</p>
   * @public
   */
  originationPhoneNumberId: string | undefined;

  /**
   * <p>The PEM-encoded 2048-bit RSA public key to set. Mutually exclusive with <code>kmsKeyArn</code>.</p>
   * @public
   */
  businessPublicKey?: string | undefined;

  /**
   * <p>The ARN of a customer managed asymmetric RSA key in Amazon Web Services KMS. Mutually exclusive with <code>businessPublicKey</code>.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface PutWhatsAppBusinessPublicKeyOutput {}

/**
 * @public
 */
export interface SendWhatsAppCallEventInput {
  /**
   * <p>The unique identifier of the origination phone number for the call. The phone number identifiers are formatted as <code>phone-number-id-01234567890123456789012345678901</code>. Use <code>GetLinkedWhatsAppBusinessAccount</code> to find a phone number's ID.</p>
   * @public
   */
  originationPhoneNumberId: string | undefined;

  /**
   * <p>The version of the Meta Graph API to use for the request.</p>
   * @public
   */
  metaApiVersion: string | undefined;

  /**
   * <p>The call event payload to send, as a JSON blob in the format defined by the Meta calling API.</p>
   * @public
   */
  callEvent: Uint8Array | undefined;
}

/**
 * @public
 */
export interface SendWhatsAppCallEventOutput {
  /**
   * <p>The unique identifier that Meta assigns to the call.</p>
   * @public
   */
  callId: string | undefined;
}

/**
 * @public
 */
export interface SendWhatsAppMessageInput {
  /**
   * <p>The ID of the phone number used to send the WhatsApp message. If you are sending a media
   *          file only the <code>originationPhoneNumberId</code> used to upload the file can be used.
   *          Phone number identifiers are formatted as
   *             <code>phone-number-id-01234567890123456789012345678901</code>. Use
   *          <a href="https://docs.aws.amazon.com/social-messaging/latest/APIReference/API_GetLinkedWhatsAppBusinessAccount.html">GetLinkedWhatsAppBusinessAccount</a> to find a phone number's
   *          id.</p>
   * @public
   */
  originationPhoneNumberId: string | undefined;

  /**
   * <p>The message to send through WhatsApp. The length is in KB. The message field passes through a WhatsApp
   *          Message object, see <a href="https://developers.facebook.com/docs/whatsapp/cloud-api/reference/messages">Messages</a> in the <i>WhatsApp Business Platform Cloud API
   *                Reference</i>.</p>
   * @public
   */
  message: Uint8Array | undefined;

  /**
   * <p>The API version for the request formatted as <code>v\{VersionNumber\}</code>. For a list of supported API versions and Amazon Web Services Regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/end-user-messaging.html">
   *                <i>Amazon Web Services End User Messaging Social API</i> Service Endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  metaApiVersion: string | undefined;
}

/**
 * @public
 */
export interface SendWhatsAppMessageOutput {
  /**
   * <p>The unique identifier of the message.</p>
   * @public
   */
  messageId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateLinkedWhatsAppBusinessAccountPhoneNumberInput {
  /**
   * <p>The unique identifier of the phone number to update. The phone number identifiers are formatted as <code>phone-number-id-01234567890123456789012345678901</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The calling settings to apply to the phone number.</p>
   * @public
   */
  callSettings: WhatsAppCallSettings | undefined;
}

/**
 * @public
 */
export interface UpdateLinkedWhatsAppBusinessAccountPhoneNumberOutput {
  /**
   * <p>The unique identifier of the phone number that was updated.</p>
   * @public
   */
  phoneNumberId: string | undefined;
}

/**
 * @public
 */
export interface UpdateWhatsAppUsernameInput {
  /**
   * <p>The unique identifier of the phone number to set the username for. The phone number identifiers are formatted as <code>phone-number-id-01234567890123456789012345678901</code>. Use <code>GetLinkedWhatsAppBusinessAccount</code> to find a phone number's ID.</p>
   * @public
   */
  originationPhoneNumberId: string | undefined;

  /**
   * <p>The username to adopt. A username is 3 to 35 characters long and can contain only lowercase letters (a-z), digits (0-9), periods (.), and underscores (_). It must contain at least one letter, can't start or end with a period or contain two consecutive periods, can't start with <code>www</code>, and can't end with a domain suffix such as <code>.com</code>.</p>
   *          <p>Usernames are compared without regard to case. Meta can reject a username that meets these rules. If a Facebook Page or Instagram account already uses the username, you must link your phone number to that account first.</p>
   * @public
   */
  username: string | undefined;

  /**
   * <p>What to do when another phone number in the same business portfolio already uses the username. Valid values are <code>none</code> and <code>force_transfer</code>. With <code>none</code>, the default, the request fails. With <code>force_transfer</code>, the username moves from the other phone number to this one.</p>
   * @public
   */
  transferAction?: string | undefined;
}

/**
 * @public
 */
export interface UpdateWhatsAppUsernameOutput {
  /**
   * <p>The status of the username. Valid values are <code>approved</code>, when WhatsApp users can see the username, and <code>reserved</code>, when the username is held for the phone number but not yet visible.</p>
   * @public
   */
  status?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to retrieve the tags from.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * <p>The status code of the response.</p>
   * @public
   */
  statusCode?: number | undefined;

  /**
   * <p>The tags for the resource.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to tag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The tags to add to the resource.</p>
   * @public
   */
  tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagResourceOutput {
  /**
   * <p>The status code of the tag resource operation.</p>
   * @public
   */
  statusCode?: number | undefined;
}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to remove tags from.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The keys of the tags to remove from the resource.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceOutput {
  /**
   * <p>The status code of the untag resource operation.</p>
   * @public
   */
  statusCode?: number | undefined;
}
