// smithy-typescript generated code
import type {
  BaseSectionName,
  ChecklistItemStatus,
  CustomTemplateBase,
  DatasetStatus,
  DatasetType,
  DomainStatus,
  EncounterType,
  EncryptionType,
  FeedbackArtifactType,
  InsightsType,
  JobStatus,
  ManagedNoteTemplate,
  MedicalScribeLanguageCode,
  MedicalScribeMediaEncoding,
  MedicalScribeParticipantRole,
  MedicalScribeSessionControlEventType,
  MedicalScribeStreamStatus,
  PatientStatus,
  PeriodontalReviewReason,
  PeriodontalSiteName,
  PostStreamArtifactGenerationStatus,
  Pronouns,
  ProviderRole,
  Sex,
  Specialty,
  SubscriptionStatus,
} from "./enums";
import type { InternalServerException, ValidationException } from "./errors";

/**
 * @public
 */
export interface ActivateSubscriptionInput {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * The unique identifier of the Subscription.
   *
   * @public
   */
  subscriptionId: string | undefined;
}

/**
 * Complete subscription resource data.
 *
 * @public
 */
export interface SubscriptionDescription {
  /**
   * @public
   */
  domainId: string | undefined;

  /**
   * @public
   */
  subscriptionId: string | undefined;

  /**
   * @public
   */
  arn: string | undefined;

  /**
   * @public
   */
  status: SubscriptionStatus | undefined;

  /**
   * @public
   */
  createdAt: Date | undefined;

  /**
   * @public
   */
  lastUpdatedAt: Date | undefined;

  /**
   * @public
   */
  activatedAt?: Date | undefined;

  /**
   * @public
   */
  deactivatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ActivateSubscriptionOutput {
  /**
   * @public
   */
  subscription?: SubscriptionDescription | undefined;
}

/**
 * An empty structure. Set `allSections` to this structure to keep every standard section of the base template without listing the
 * sections by name.
 *
 * @public
 */
export interface AllBaseSections {}

/**
 * Details about a generated artifact including location and status
 *
 * @public
 */
export interface ArtifactDetails {
  /**
   * @public
   */
  outputLocation?: string | undefined;

  /**
   * The generation status of the artifact
   *
   * @public
   */
  status?: PostStreamArtifactGenerationStatus | undefined;

  /**
   * The reason for failure if the artifact generation failed
   *
   * @public
   */
  failureReason?: string | undefined;
}

/**
 * The standard sections of the base template to keep in the note. Specify exactly one of `allSections` or `sectionNames`. Neither member
 * has a default. If you omit `baseSectionsToInclude`, the note contains only the sections that `templateInstructions` define.
 *
 * @public
 */
export type BaseSectionSelection =
  | BaseSectionSelection.AllSectionsMember
  | BaseSectionSelection.SectionNamesMember
  | BaseSectionSelection.$UnknownMember;

/**
 * @public
 */
export namespace BaseSectionSelection {
  /**
   * Specifies that the note keeps every standard section of the base template.
   *
   * @public
   */
  export interface AllSectionsMember {
    allSections: AllBaseSections;
    sectionNames?: never;
    $unknown?: never;
  }

  /**
   * The standard sections of the base template to keep in the note. The note leaves out the standard sections that you don't list. Specify
   * 1 to 50 names, with no duplicates. Names are case sensitive.
   *
   * Each name must be a standard section of `HISTORY_AND_PHYSICAL`: `CHIEF_COMPLAINT`, `HISTORY_OF_PRESENT_ILLNESS`, `REVIEW_OF_SYSTEMS`,
   * `PAST_MEDICAL_HISTORY`, `PAST_FAMILY_HISTORY`, `PAST_SOCIAL_HISTORY`, `PHYSICAL_EXAMINATION`, `DIAGNOSTIC_TESTING`, `ASSESSMENT`, or
   * `PLAN`.
   *
   * @public
   */
  export interface SectionNamesMember {
    allSections?: never;
    sectionNames: BaseSectionName[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    allSections?: never;
    sectionNames?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    allSections: (value: AllBaseSections) => T;
    sectionNames: (value: BaseSectionName[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Contains a checklist item and its discussion status.
 *
 * @public
 */
export interface ChecklistItem {
  /**
   * The key that uniquely identifies the item within the checklist. For a managed note template, this value is a service-defined section
   * key, such as `CHIEF_COMPLAINT`. For a custom note template, this value is the `sectionHeader` of the section that you defined.
   *
   * @public
   */
  itemKey: string | undefined;

  /**
   * The discussion status of the checklist item. The following values are valid:
   *
   * - `DISCUSSED`: The conversation has covered the item.
   * - `PARTIALLY_DISCUSSED`: The conversation has covered part of the item.
   * - `NOT_DISCUSSED`: The conversation has not covered the item.
   *
   * The status usually progresses toward `DISCUSSED`, but it can return to `NOT_DISCUSSED` if a speaker retracts a statement.
   *
   * @public
   */
  status: ChecklistItemStatus | undefined;
}

/**
 * Contains the sections of a note template checklist and the discussion status of each section.
 *
 * @public
 */
export interface Checklist {
  /**
   * The identifier of the checklist. For a managed note template, this value is the template type, such as `HISTORY_AND_PHYSICAL`. For a
   * custom note template, this value is `CUSTOM_` followed by the template base, such as `CUSTOM_GIRPP`.
   *
   * @public
   */
  checklistId: string | undefined;

  /**
   * The checklist items in template order. The list contains one item for each checklist section, including sections that have not been
   * discussed.
   *
   * @public
   */
  items: ChecklistItem[] | undefined;
}

/**
 * Results of clinical note generation including note, transcript, and summary
 *
 * @public
 */
export interface ClinicalNoteGenerationResult {
  /**
   * Details about the generated clinical note
   *
   * @public
   */
  noteResult?: ArtifactDetails | undefined;

  /**
   * Details about the generated transcript
   *
   * @public
   */
  transcriptResult?: ArtifactDetails | undefined;

  /**
   * Details about the generated after visit summary
   *
   * @public
   */
  afterVisitSummaryResult?: ArtifactDetails | undefined;
}

/**
 * Instructions for generating a specific section of a clinical note
 *
 * @public
 */
export interface TemplateSectionInstruction {
  /**
   * The header for this section of the template
   *
   * @public
   */
  sectionHeader: string | undefined;

  /**
   * The instruction for generating this section
   *
   * @public
   */
  sectionInstruction: string | undefined;
}

/**
 * Configuration for using a custom note template with specific instructions
 *
 * @public
 */
export interface CustomTemplate {
  /**
   * The base template type to customize
   *
   * @public
   */
  templateType: CustomTemplateBase | undefined;

  /**
   * Custom instructions for each section of the template. If you provide instructions, specify 1 to 20. If you omit them, you must set
   * `baseSectionsToInclude`, and the note contains only the standard sections that you keep.
   *
   * Without `baseSectionsToInclude`, the note contains exactly the sections that these instructions define.
   *
   * With `baseSectionsToInclude`, an instruction whose `sectionHeader` is the name of a standard section that you keep rewrites that
   * section. An instruction with any other header adds a section to the note. The service rejects a header that names a standard section
   * that you don't keep. It also rejects a header that matches a standard section name except for case or underscores, for example `plan`
   * or `HistoryOfPresentIllness`. Section headers must be unique.
   *
   * @public
   */
  templateInstructions?: TemplateSectionInstruction[] | undefined;

  /**
   * Additive template customization is in preview release for Amazon Connect Health and is subject to change. To request access to this
   * feature, contact your AWS account team.
   *
   * The standard sections of the base template (`templateType`) to keep in the note. The service generates the sections that you keep as it
   * does for the base template, so you only need to provide instructions for the sections that you add or rewrite. You can use this only
   * when `templateType` is `HISTORY_AND_PHYSICAL`.
   *
   * @public
   */
  baseSectionsToInclude?: BaseSectionSelection | undefined;
}

/**
 * Configuration for using a managed note template
 *
 * @public
 */
export interface ManagedTemplate {
  /**
   * The type of managed template to use
   *
   * @public
   */
  templateType: ManagedNoteTemplate | undefined;
}

/**
 * Settings for the note template to use for clinical note generation
 *
 * @public
 */
export type NoteTemplateSettings =
  | NoteTemplateSettings.CustomTemplateMember
  | NoteTemplateSettings.ManagedTemplateMember
  | NoteTemplateSettings.$UnknownMember;

/**
 * @public
 */
export namespace NoteTemplateSettings {
  /**
   * @public
   */
  export interface ManagedTemplateMember {
    managedTemplate: ManagedTemplate;
    customTemplate?: never;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface CustomTemplateMember {
    managedTemplate?: never;
    customTemplate: CustomTemplate;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    managedTemplate?: never;
    customTemplate?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    managedTemplate: (value: ManagedTemplate) => T;
    customTemplate: (value: CustomTemplate) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Settings for generating clinical notes from the audio stream
 *
 * @public
 */
export interface ClinicalNoteGenerationSettings {
  /**
   * Settings for the note template to use
   *
   * @public
   */
  noteTemplateSettings: NoteTemplateSettings | undefined;
}

/**
 * Response containing custom template information
 *
 * @public
 */
export interface CustomTemplateResponse {
  /**
   * The base template type that was customized
   *
   * @public
   */
  templateType?: CustomTemplateBase | undefined;
}

/**
 * Response containing managed template information
 *
 * @public
 */
export interface ManagedTemplateResponse {
  /**
   * The type of managed template used
   *
   * @public
   */
  templateType?: ManagedNoteTemplate | undefined;
}

/**
 * Response containing note template settings
 *
 * @public
 */
export type NoteTemplateSettingsResponse =
  | NoteTemplateSettingsResponse.CustomTemplateMember
  | NoteTemplateSettingsResponse.ManagedTemplateMember
  | NoteTemplateSettingsResponse.$UnknownMember;

/**
 * @public
 */
export namespace NoteTemplateSettingsResponse {
  /**
   * @public
   */
  export interface ManagedTemplateMember {
    managedTemplate: ManagedTemplateResponse;
    customTemplate?: never;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface CustomTemplateMember {
    managedTemplate?: never;
    customTemplate: CustomTemplateResponse;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    managedTemplate?: never;
    customTemplate?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    managedTemplate: (value: ManagedTemplateResponse) => T;
    customTemplate: (value: CustomTemplateResponse) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Response containing settings for clinical note generation
 *
 * @public
 */
export interface ClinicalNoteGenerationSettingsResponse {
  /**
   * Settings for the note template used
   *
   * @public
   */
  noteTemplateSettings?: NoteTemplateSettingsResponse | undefined;
}

/**
 * The configuration of a medical coding dataset. Amazon Connect Health uses the coded examples that are in the input location when you
 * create the dataset, and writes evaluation scores to the output location, with your permissions. Later changes to the input location
 * don't change the dataset.
 *
 * @public
 */
export interface MedicalCodingDatasetConfig {
  /**
   * The Amazon S3 location of your coded examples. You need s3:GetObject and s3:ListBucket permissions for it, and kms:Decrypt if you
   * encrypt it with an AWS KMS key.
   *
   * @public
   */
  s3InputPath: string | undefined;

  /**
   * The Amazon S3 location where Amazon Connect Health writes the evaluation scores for the dataset. You need s3:PutObject permission for
   * it, and kms:GenerateDataKey if you encrypt it with an AWS KMS key.
   *
   * @public
   */
  s3OutputPath: string | undefined;
}

/**
 * The configuration of a Dataset. Set one member, which determines the dataset type.
 *
 * @public
 */
export type DatasetConfig =
  | DatasetConfig.MedicalCodingMember
  | DatasetConfig.$UnknownMember;

/**
 * @public
 */
export namespace DatasetConfig {
  /**
   * The configuration of a medical coding dataset, which tailors medical coding jobs to your coded examples.
   *
   * @public
   */
  export interface MedicalCodingMember {
    medicalCoding: MedicalCodingDatasetConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    medicalCoding?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    medicalCoding: (value: MedicalCodingDatasetConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateDatasetInput {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * A name for the dataset.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The configuration of the dataset. The member that you set determines the dataset type. You can't change the configuration after you
   * create the dataset.
   *
   * @public
   */
  config: DatasetConfig | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous
   * request, the operation returns the dataset that the first request created. If you reuse a clientToken with different parameters, the
   * request fails with ConflictException. Use a new clientToken for a request with different parameters.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateDatasetOutput {
  /**
   * The Amazon Resource Name (ARN) of the dataset.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The unique identifier of the dataset.
   *
   * @public
   */
  datasetId: string | undefined;

  /**
   * The type of the dataset, determined by the configuration that you provided.
   *
   * @public
   */
  type: DatasetType | undefined;

  /**
   * The status of the dataset. A new dataset has the status CREATING.
   *
   * @public
   */
  status: DatasetStatus | undefined;

  /**
   * The date and time that the dataset was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * Input configuration for creating a web application. Used only in CreateDomain operation input.
 *
 * @public
 */
export interface CreateWebAppConfiguration {
  /**
   * ARN of the IAM role used for EHR operations.
   *
   * @public
   */
  ehrRole: string | undefined;

  /**
   * The Identity Center instance ID to use for creating the application.
   *
   * @public
   */
  idcInstanceId: string | undefined;

  /**
   * The AWS region where Identity Center is configured.
   *
   * @public
   */
  idcRegion: string | undefined;
}

/**
 * @public
 */
export interface CreateDomainInput {
  /**
   * The name for the new Domain.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The ARN of the KMS key to use for encrypting data in this Domain.
   *
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * Configuration for the Domain web application. Optional, but if provided all fields are required.
   *
   * @public
   */
  webAppSetupConfiguration?: CreateWebAppConfiguration | undefined;

  /**
   * Tags to associate with the Domain.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Encryption context for a Domain.
 *
 * @public
 */
export interface EncryptionContext {
  /**
   * The type of encryption key used.
   *
   * @public
   */
  encryptionType: EncryptionType | undefined;

  /**
   * The ARN of the KMS key. Only present when encryptionType is CUSTOMER_MANAGED_KEY.
   *
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * Configuration for the Domain web application, including Identity Center settings. If provided, all fields are required.
 *
 * @public
 */
export interface WebAppConfiguration {
  /**
   * ARN of the IAM role used for EHR operations.
   *
   * @public
   */
  ehrRole: string | undefined;

  /**
   * The Identity Center application ID associated with this Domain.
   *
   * @public
   */
  idcApplicationId: string | undefined;

  /**
   * The AWS region where Identity Center is configured.
   *
   * @public
   */
  idcRegion: string | undefined;
}

/**
 * @public
 */
export interface CreateDomainOutput {
  /**
   * @public
   */
  domainId: string | undefined;

  /**
   * @public
   */
  arn: string | undefined;

  /**
   * @public
   */
  name: string | undefined;

  /**
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * @public
   */
  encryptionContext?: EncryptionContext | undefined;

  /**
   * @public
   */
  status: DomainStatus | undefined;

  /**
   * @public
   */
  webAppUrl?: string | undefined;

  /**
   * @public
   */
  webAppConfiguration?: WebAppConfiguration | undefined;

  /**
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateSubscriptionInput {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;
}

/**
 * @public
 */
export interface CreateSubscriptionOutput {
  /**
   * @public
   */
  domainId: string | undefined;

  /**
   * @public
   */
  subscriptionId: string | undefined;

  /**
   * @public
   */
  arn: string | undefined;

  /**
   * @public
   */
  status: SubscriptionStatus | undefined;

  /**
   * @public
   */
  createdAt: Date | undefined;

  /**
   * @public
   */
  lastUpdatedAt: Date | undefined;

  /**
   * @public
   */
  activatedAt?: Date | undefined;

  /**
   * @public
   */
  deactivatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface DeactivateSubscriptionInput {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * The unique identifier of the Subscription.
   *
   * @public
   */
  subscriptionId: string | undefined;
}

/**
 * @public
 */
export interface DeactivateSubscriptionOutput {
  /**
   * @public
   */
  subscription?: SubscriptionDescription | undefined;
}

/**
 * @public
 */
export interface DeleteDatasetInput {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * The unique identifier of the dataset to delete.
   *
   * @public
   */
  datasetId: string | undefined;
}

/**
 * @public
 */
export interface DeleteDatasetOutput {
  /**
   * The Amazon Resource Name (ARN) of the dataset.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The unique identifier of the dataset.
   *
   * @public
   */
  datasetId: string | undefined;

  /**
   * The status of the dataset. After Amazon Connect Health accepts the request, the status is DELETING.
   *
   * @public
   */
  status: DatasetStatus | undefined;
}

/**
 * @public
 */
export interface DeleteDomainInput {
  /**
   * The id of the Domain to delete
   *
   * @public
   */
  domainId: string | undefined;
}

/**
 * @public
 */
export interface DeleteDomainOutput {
  /**
   * The id of the Domain requested for deletion
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * The ARN of the Domain that was requested for deletion
   *
   * @public
   */
  arn: string | undefined;

  /**
   * Current status of Domain
   *
   * @public
   */
  status: DomainStatus | undefined;
}

/**
 * @public
 */
export interface GetDatasetInput {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * The unique identifier of the dataset.
   *
   * @public
   */
  datasetId: string | undefined;
}

/**
 * The results of building a medical coding dataset.
 *
 * @public
 */
export interface MedicalCodingDatasetArtifacts {
  /**
   * The Amazon S3 location, under the s3OutputPath of the dataset, of the evaluation scores for the dataset.
   *
   * @public
   */
  evaluationS3Uri?: string | undefined;
}

/**
 * The results of building a Dataset, by dataset type.
 *
 * @public
 */
export type DatasetArtifacts =
  | DatasetArtifacts.MedicalCodingMember
  | DatasetArtifacts.$UnknownMember;

/**
 * @public
 */
export namespace DatasetArtifacts {
  /**
   * The results of building a medical coding dataset.
   *
   * @public
   */
  export interface MedicalCodingMember {
    medicalCoding: MedicalCodingDatasetArtifacts;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    medicalCoding?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    medicalCoding: (value: MedicalCodingDatasetArtifacts) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetDatasetOutput {
  /**
   * The Amazon Resource Name (ARN) of the dataset.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The unique identifier of the dataset.
   *
   * @public
   */
  datasetId: string | undefined;

  /**
   * The name of the dataset.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The type of the dataset.
   *
   * @public
   */
  type: DatasetType | undefined;

  /**
   * The configuration that you provided when you created the dataset.
   *
   * @public
   */
  config: DatasetConfig | undefined;

  /**
   * The status of the dataset.
   *
   * @public
   */
  status: DatasetStatus | undefined;

  /**
   * Details about the status of the dataset, such as the reason that it failed to build or delete.
   *
   * @public
   */
  statusDetails?: string | undefined;

  /**
   * The results of building the dataset, such as medical coding evaluation scores. Available after Amazon Connect Health builds the
   * dataset.
   *
   * @public
   */
  artifacts?: DatasetArtifacts | undefined;

  /**
   * The date and time that the dataset was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time that the dataset was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetDomainInput {
  /**
   * The id of the Domain to get
   *
   * @public
   */
  domainId: string | undefined;
}

/**
 * @public
 */
export interface GetDomainOutput {
  /**
   * @public
   */
  domainId: string | undefined;

  /**
   * @public
   */
  arn: string | undefined;

  /**
   * @public
   */
  name: string | undefined;

  /**
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * @public
   */
  encryptionContext?: EncryptionContext | undefined;

  /**
   * @public
   */
  status: DomainStatus | undefined;

  /**
   * @public
   */
  webAppUrl?: string | undefined;

  /**
   * @public
   */
  webAppConfiguration?: WebAppConfiguration | undefined;

  /**
   * @public
   */
  createdAt: Date | undefined;

  /**
   * Tags associated with the Domain
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetMedicalCodingJobRequest {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * The unique identifier of the medical coding job.
   *
   * @public
   */
  jobId: string | undefined;
}

/**
 * Encounter context for a medical coding job. All fields are optional.
 *
 * @public
 */
export interface MedicalCodesEncounterContext {
  /**
   * The type of the encounter, either in person or telehealth.
   *
   * @public
   */
  encounterType?: EncounterType | undefined;

  /**
   * The reason for the encounter. The reason can contain letters, numbers, spaces, periods, commas, and hyphens, and can't contain only
   * spaces.
   *
   * @public
   */
  encounterReason?: string | undefined;

  /**
   * Specifies whether the encounter took place outside regular business hours.
   *
   * @public
   */
  afterHours?: boolean | undefined;

  /**
   * The date of the encounter, in YYYY-MM-DD format. The date can't be more than one day after the current date in UTC.
   *
   * @public
   */
  encounterDate?: string | undefined;

  /**
   * The duration of the encounter, in minutes, from 1 to 1440.
   *
   * @public
   */
  encounterDurationMinutes?: number | undefined;
}

/**
 * The location of the results of a medical coding job.
 *
 * @public
 */
export interface MedicalCodingOutput {
  /**
   * The Amazon S3 location of the medical codes that the job generated.
   *
   * @public
   */
  uri: string | undefined;
}

/**
 * The output configuration for a medical coding job.
 *
 * @public
 */
export interface MedicalCodingOutputDataConfig {
  /**
   * The Amazon S3 location where Amazon Connect Health writes the results of the job.
   *
   * @public
   */
  s3OutputPath: string | undefined;
}

/**
 * Patient context for a medical coding job. All fields are optional.
 *
 * @public
 */
export interface MedicalCodesPatientContext {
  /**
   * The sex of the patient.
   *
   * @public
   */
  sex?: Sex | undefined;

  /**
   * The status of the patient, either new or established.
   *
   * @public
   */
  status?: PatientStatus | undefined;

  /**
   * The date of birth of the patient, in YYYY-MM-DD format. The date can't be after the current date in UTC.
   *
   * @public
   */
  dateOfBirth?: string | undefined;

  /**
   * The insurance of the patient.
   *
   * @public
   */
  insurance?: string | undefined;
}

/**
 * @public
 */
export interface GetMedicalCodingJobResponse {
  /**
   * The unique identifier of the medical coding job.
   *
   * @public
   */
  jobId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the medical coding job.
   *
   * @public
   */
  jobArn: string | undefined;

  /**
   * The status of the medical coding job.
   *
   * @public
   */
  jobStatus: JobStatus | undefined;

  /**
   * The date and time that the medical coding job was created.
   *
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * The date and time that the medical coding job was last updated.
   *
   * @public
   */
  updatedTime?: Date | undefined;

  /**
   * The clinical text that the medical coding job codes.
   *
   * @public
   */
  text: string | undefined;

  /**
   * The patient context that you provided for the job.
   *
   * @public
   */
  patientContext?: MedicalCodesPatientContext | undefined;

  /**
   * The encounter context that you provided for the job.
   *
   * @public
   */
  encounterContext?: MedicalCodesEncounterContext | undefined;

  /**
   * The output configuration that you provided for the job.
   *
   * @public
   */
  outputDataConfig: MedicalCodingOutputDataConfig | undefined;

  /**
   * The unique identifier of the dataset that the job codes against. Not returned if the job uses the general medical coding knowledge
   * base.
   *
   * @public
   */
  datasetId?: string | undefined;

  /**
   * The location of the job results. Returned when the job succeeds.
   *
   * @public
   */
  medicalCodingOutput?: MedicalCodingOutput | undefined;

  /**
   * Details about the status of the job, such as the reason that it failed.
   *
   * @public
   */
  statusDetails?: string | undefined;
}

/**
 * @public
 */
export interface GetMedicalScribeListeningSessionInput {
  /**
   * The Session identifier
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * The Domain identifier
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * The Subscription identifier
   *
   * @public
   */
  subscriptionId: string | undefined;
}

/**
 * Defines a channel in the audio stream
 *
 * @public
 */
export interface MedicalScribeChannelDefinition {
  /**
   * The channel identifier
   *
   * @public
   */
  channelId: number | undefined;

  /**
   * The role of the participant on this channel
   *
   * @public
   */
  participantRole: MedicalScribeParticipantRole | undefined;
}

/**
 * Results of medical code generation, including the medical codes and the medical coding job.
 *
 * @public
 */
export interface MedicalCodeGenerationResult {
  /**
   * Details about the generated medical codes. If the status is SKIPPED, medical codes weren't generated, for example because the clinical
   * note wasn't generated or had no content.
   *
   * @public
   */
  medicalCodesResult?: ArtifactDetails | undefined;

  /**
   * The identifier of the medical coding job that generated the medical codes. To submit feedback on the medical codes, use this value as
   * the artifactSourceId, with the artifactType MEDICAL_CODES, in SubmitFeedback.
   *
   * @public
   */
  jobId?: string | undefined;
}

/**
 * Results of post-stream actions performed after the audio stream ended
 *
 * @public
 */
export interface MedicalScribePostStreamActionsResult {
  /**
   * Results of clinical note generation
   *
   * @public
   */
  clinicalNoteGenerationResult?: ClinicalNoteGenerationResult | undefined;

  /**
   * Results of medical code generation. Returned if medical code generation runs for the session. Not returned if you set enabled to false
   * in medicalCodeGenerationSettings.
   *
   * @public
   */
  medicalCodeGenerationResult?: MedicalCodeGenerationResult | undefined;
}

/**
 * Response containing settings for medical code generation.
 *
 * @public
 */
export interface MedicalCodeGenerationSettingsResponse {
  /**
   * Indicates whether medical code generation was requested for the session.
   *
   * @public
   */
  enabled?: boolean | undefined;
}

/**
 * Response containing settings for post-stream actions
 *
 * @public
 */
export interface MedicalScribePostStreamActionSettingsResponse {
  /**
   * @public
   */
  outputS3Uri: string | undefined;

  /**
   * Settings for clinical note generation
   *
   * @public
   */
  clinicalNoteGenerationSettings: ClinicalNoteGenerationSettingsResponse | undefined;

  /**
   * Settings for medical code generation. Returned only if you specified medicalCodeGenerationSettings when you started the session.
   *
   * @public
   */
  medicalCodeGenerationSettings?: MedicalCodeGenerationSettingsResponse | undefined;
}

/**
 * Detailed information about a Medical Scribe listening session
 *
 * @public
 */
export interface MedicalScribeListeningSessionDetails {
  /**
   * The Session identifier
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * The Domain identifier
   *
   * @public
   */
  domainId?: string | undefined;

  /**
   * The Subscription identifier
   *
   * @public
   */
  subscriptionId?: string | undefined;

  /**
   * The Language Code for the audio in the session
   *
   * @public
   */
  languageCode?: MedicalScribeLanguageCode | undefined;

  /**
   * The sample rate of the input audio
   *
   * @public
   */
  mediaSampleRateHertz?: number | undefined;

  /**
   * The encoding for the input audio
   *
   * @public
   */
  mediaEncoding?: MedicalScribeMediaEncoding | undefined;

  /**
   * Channel definitions for the audio stream
   *
   * @public
   */
  channelDefinitions?: MedicalScribeChannelDefinition[] | undefined;

  /**
   * Settings for post-stream actions
   *
   * @public
   */
  postStreamActionSettings?: MedicalScribePostStreamActionSettingsResponse | undefined;

  /**
   * Results of post-stream actions
   *
   * @public
   */
  postStreamActionResult?: MedicalScribePostStreamActionsResult | undefined;

  /**
   * Indicates whether encounter context was provided
   *
   * @public
   */
  encounterContextProvided?: boolean | undefined;

  /**
   * Indicates whether medical coding context was provided.
   *
   * @public
   */
  medicalCodingContextProvided?: boolean | undefined;

  /**
   * The current status of the stream
   *
   * @public
   */
  streamStatus?: MedicalScribeStreamStatus | undefined;

  /**
   * The timestamp when the stream was created
   *
   * @public
   */
  streamCreationTime?: Date | undefined;

  /**
   * The timestamp when the stream ended
   *
   * @public
   */
  streamEndTime?: Date | undefined;
}

/**
 * @public
 */
export interface GetMedicalScribeListeningSessionOutput {
  /**
   * Details about the Medical Scribe listening session
   *
   * @public
   */
  medicalScribeListeningSessionDetails?: MedicalScribeListeningSessionDetails | undefined;
}

/**
 * @public
 */
export interface GetPatientInsightsJobRequest {
  /**
   * @public
   */
  domainId: string | undefined;

  /**
   * @public
   */
  jobId: string | undefined;
}

/**
 * Details for an encounter
 *
 * @public
 */
export interface PatientInsightsEncounterContext {
  /**
   * Chief complaint for the visit
   *
   * @public
   */
  encounterReason: string | undefined;
}

/**
 * FHIR server configuration for input data source
 *
 * @public
 */
export interface FHIRServer {
  /**
   * FHIR server endpoint URL for accessing patient data.
   *
   * @public
   */
  fhirEndpoint: string | undefined;

  /**
   * OAuth token for authenticating with the FHIR server.
   *
   * @public
   */
  oauthToken?: string | undefined;
}

/**
 * S3 uri for input data source
 *
 * @public
 */
export interface S3Source {
  /**
   * The S3 URI.
   *
   * @public
   */
  uri: string | undefined;
}

/**
 * Configuration details for input patient data
 *
 * @public
 */
export interface InputDataConfig {
  /**
   * FHIR server configuration to retrieve patient data.
   *
   * @public
   */
  fhirServer?: FHIRServer | undefined;

  /**
   * List of S3 sources containing patient data.
   *
   * @public
   */
  s3Sources?: S3Source[] | undefined;
}

/**
 * Details for insights that user wants to generate
 *
 * @public
 */
export interface InsightsContext {
  /**
   * @public
   */
  insightsType: InsightsType | undefined;
}

/**
 * Output of patient insights job
 *
 * @public
 */
export interface InsightsOutput {
  /**
   * @public
   */
  uri: string | undefined;
}

/**
 * Configuration details for insights output.
 *
 * @public
 */
export interface OutputDataConfig {
  /**
   * S3 URI where the insights output will be stored.
   *
   * @public
   */
  s3OutputPath: string | undefined;
}

/**
 * Details for a patient
 *
 * @public
 */
export interface PatientInsightsPatientContext {
  /**
   * Unique identifier of the patient
   *
   * @public
   */
  patientId: string | undefined;

  /**
   * Date of birth of the patient.
   *
   * @public
   */
  dateOfBirth?: string | undefined;

  /**
   * Pronouns preferred by the patient.
   *
   * @public
   */
  pronouns?: Pronouns | undefined;
}

/**
 * Details for user initiating insights job
 *
 * @public
 */
export interface UserContext {
  /**
   * @public
   */
  role: ProviderRole | undefined;

  /**
   * Unique identifier of the user
   *
   * @public
   */
  userId: string | undefined;

  /**
   * @public
   */
  specialty?: Specialty | undefined;
}

/**
 * @public
 */
export interface GetPatientInsightsJobResponse {
  /**
   * @public
   */
  jobId: string | undefined;

  /**
   * @public
   */
  jobArn: string | undefined;

  /**
   * @public
   */
  jobStatus: JobStatus | undefined;

  /**
   * Date and time the patient insights job was submitted.
   *
   * @public
   */
  creationTime?: Date | undefined;

  /**
   * Date and time the patient insights job was last updated.
   *
   * @public
   */
  updatedTime?: Date | undefined;

  /**
   * @public
   */
  insightsOutput?: InsightsOutput | undefined;

  /**
   * Contains information about the status of a job.
   *
   * @public
   */
  statusDetails?: string | undefined;

  /**
   * @public
   */
  patientContext: PatientInsightsPatientContext | undefined;

  /**
   * @public
   */
  insightsContext: InsightsContext | undefined;

  /**
   * @public
   */
  encounterContext: PatientInsightsEncounterContext | undefined;

  /**
   * @public
   */
  userContext: UserContext | undefined;

  /**
   * @public
   */
  inputDataConfig: InputDataConfig | undefined;

  /**
   * @public
   */
  outputDataConfig: OutputDataConfig | undefined;
}

/**
 * @public
 */
export interface GetSubscriptionInput {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * The unique identifier of the Subscription.
   *
   * @public
   */
  subscriptionId: string | undefined;
}

/**
 * @public
 */
export interface GetSubscriptionOutput {
  /**
   * @public
   */
  subscription?: SubscriptionDescription | undefined;
}

/**
 * @public
 */
export interface ListDatasetsInput {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * Returns only datasets of this type.
   *
   * @public
   */
  type?: DatasetType | undefined;

  /**
   * The token for the next page of results, from a previous ListDatasets response. If you don't specify a value, the operation returns the
   * first page of results.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of datasets to return in one page. The default is 100.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Summary information about a Dataset.
 *
 * @public
 */
export interface DatasetSummary {
  /**
   * The Amazon Resource Name (ARN) of the dataset.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The unique identifier of the dataset.
   *
   * @public
   */
  datasetId: string | undefined;

  /**
   * The name of the dataset.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The type of the dataset.
   *
   * @public
   */
  type: DatasetType | undefined;

  /**
   * The status of the dataset.
   *
   * @public
   */
  status: DatasetStatus | undefined;

  /**
   * Details about the status of the dataset, such as the reason that it failed to build or delete.
   *
   * @public
   */
  statusDetails?: string | undefined;

  /**
   * The date and time that the dataset was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time that the dataset was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListDatasetsOutput {
  /**
   * A list of dataset summaries.
   *
   * @public
   */
  items: DatasetSummary[] | undefined;

  /**
   * The token for the next page of results. Not returned if there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDomainsInput {
  /**
   * Filter by Domain status.
   *
   * @public
   */
  status?: DomainStatus | undefined;

  /**
   * Maximum number of results to return.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Token for pagination.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary information about a Domain.
 *
 * @public
 */
export interface DomainSummary {
  /**
   * The unique identifier of the Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * @public
   */
  arn: string | undefined;

  /**
   * @public
   */
  name: string | undefined;

  /**
   * @public
   */
  status: DomainStatus | undefined;

  /**
   * The timestamp when the Domain was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface ListDomainsOutput {
  /**
   * List of Domains.
   *
   * @public
   */
  domains: DomainSummary[] | undefined;

  /**
   * Token for the next page of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSubscriptionsInput {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * Maximum number of results to return.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Token for pagination.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSubscriptionsOutput {
  /**
   * List of Subscriptions.
   *
   * @public
   */
  subscriptions: SubscriptionDescription[] | undefined;

  /**
   * Token for the next page of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * The ARN of the resource to list tags for
   *
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * The tags associated with the resource
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartMedicalCodingJobRequest {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * The clinical text to generate medical codes for, such as a clinical note.
   *
   * @public
   */
  text: string | undefined;

  /**
   * Patient context for the job. Providing this information can improve the accuracy of the medical codes.
   *
   * @public
   */
  patientContext?: MedicalCodesPatientContext | undefined;

  /**
   * Encounter context for the job. Providing this information can improve the accuracy of the medical codes.
   *
   * @public
   */
  encounterContext?: MedicalCodesEncounterContext | undefined;

  /**
   * The output configuration for the job.
   *
   * @public
   */
  outputDataConfig: MedicalCodingOutputDataConfig | undefined;

  /**
   * The unique identifier of an ACTIVE medical coding dataset in the Domain to code against. If you don't specify a dataset, the job uses
   * the general medical coding knowledge base.
   *
   * @public
   */
  datasetId?: string | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartMedicalCodingJobResponse {
  /**
   * The Amazon Resource Name (ARN) of the medical coding job.
   *
   * @public
   */
  jobArn: string | undefined;

  /**
   * The unique identifier of the medical coding job.
   *
   * @public
   */
  jobId: string | undefined;

  /**
   * The date and time that the medical coding job was created.
   *
   * @public
   */
  creationTime?: Date | undefined;
}

/**
 * An event containing audio data for the Medical Scribe stream
 *
 * @public
 */
export interface MedicalScribeAudioEvent {
  /**
   * The audio data chunk
   *
   * @public
   */
  audioChunk: Uint8Array | undefined;
}

/**
 * An event containing raw binary audio data for the Medical Scribe stream. The audio is sent as a raw binary payload rather than as a
 * base64-encoded value.
 *
 * @public
 */
export interface MedicalScribeBinaryAudioEvent {
  /**
   * The raw binary audio data chunk
   *
   * @public
   */
  audioChunk: Uint8Array | undefined;
}

/**
 * Patient and encounter context for medical code generation. Providing this information can improve the accuracy of the medical codes. To
 * provide it, you must also set enabled to true in medicalCodeGenerationSettings. All fields are optional. The service generates medical
 * codes without any field that you leave out.
 *
 * @public
 */
export interface MedicalCodingContext {
  /**
   * The sex of the patient.
   *
   * @public
   */
  sex?: Sex | undefined;

  /**
   * The status of the patient, either new or established.
   *
   * @public
   */
  status?: PatientStatus | undefined;

  /**
   * The date of birth of the patient, in YYYY-MM-DD format. The date can't be after the current date in UTC.
   *
   * @public
   */
  dateOfBirth?: string | undefined;

  /**
   * The type of the encounter, either in person or telehealth.
   *
   * @public
   */
  encounterType?: EncounterType | undefined;

  /**
   * The reason for the encounter. The reason can contain letters, numbers, spaces, periods, commas, and hyphens, and can't contain only
   * spaces.
   *
   * @public
   */
  encounterReason?: string | undefined;

  /**
   * Specifies whether the encounter took place outside regular business hours.
   *
   * @public
   */
  afterHours?: boolean | undefined;

  /**
   * The date of the encounter, in YYYY-MM-DD format. The date can't be more than one day after the current date in UTC.
   *
   * @public
   */
  encounterDate?: string | undefined;
}

/**
 * Context information about the clinical encounter
 *
 * @public
 */
export interface EncounterContext {
  /**
   * Unstructured context information in markdown format. The service uses this field for two purposes:
   *
   * - Clinical documentation: You can include background not spoken aloud during the visit, such as the reason for the visit, active
   *   problems, current medications, and allergies. After the session, the service uses this context together with the transcript to
   *   generate the clinical documentation.
   * - Real-time periodontal charting: You can include a periodontal exam setup block, described below, to specify which teeth are missing
   *   and the charting order. The block can share this field with other context.
   *
   * Real-time extraction is in preview release for Amazon Connect Health and is subject to change. To request access to this feature,
   * contact your AWS account team.
   *
   * If the session includes a periodontal exam, you can include a periodontal exam setup block in this field. The block tells the service
   * which teeth are missing and the order in which the clinician charts the mouth. With that information, the service charts dictated
   * values that don't name a tooth at the correct position. The block is optional. Without it, the service assumes that all 32 teeth are
   * present and charts them in the `quadrant_by_quadrant` order.
   *
   * The block starts with a line that contains only `[PERIO_EXAM_SETUP v1]` and ends with a line that contains only `[/PERIO_EXAM_SETUP]`.
   * These two lines must appear exactly as shown. Keys and values are not case sensitive, and every key is optional.
   *
   * Each line between the two marker lines contains one of the following keys, followed by a colon and a value:
   *
   * - `numbering`: The tooth numbering system, for example `numbering: universal`. The only valid value is `universal`, which is the
   *   default.
   * - `route`: The order in which the clinician charts the mouth, for example `route: quadrant_by_quadrant`. The default is
   *   `quadrant_by_quadrant`. For the valid values, see the next list.
   * - `missing_teeth`: A comma-separated list of the teeth that are missing, by tooth number from 1 to 32, for example
   *   `missing_teeth: 1,16,17,32`. These teeth appear in the periodontal chart with `missing` set to `true`, and the service skips them
   *   when it charts dictated values. By default, no teeth are missing.
   *
   * The `route` key accepts the following values, in which you can separate words with underscores, hyphens, or spaces:
   *
   * - `quadrant_by_quadrant`: One quadrant at a time, in the order teeth 1 to 8, 9 to 16, 17 to 24, and 25 to 32. In each quadrant, the
   *   buccal surfaces in ascending tooth order, then the lingual surfaces in descending order.
   * - `arch_buccal_then_lingual`: The upper arch (teeth 1 to 16), then the lower arch (teeth 17 to 32). In each arch, the buccal surfaces
   *   in ascending tooth order, then the lingual surfaces in descending order.
   * - `reverse_start_upper_left`: The upper arch, then the lower arch. In each arch, the buccal surfaces in descending tooth order, then
   *   the lingual surfaces in ascending order.
   * - `all_buccal_then_all_lingual`: The buccal surfaces of all teeth from 1 to 32, then the lingual surfaces from 32 to 1.
   * - `sextant_serpentine`: One sextant at a time, in the order teeth 1 to 5, 6 to 11, 12 to 16, 17 to 21, 22 to 27, and 28 to 32. In each
   *   sextant, the buccal surfaces, then the lingual surfaces, with the direction reversed from one sextant to the next.
   *
   * The block, including the marker lines, can contain up to 1,024 characters. The service ignores a longer block. If this field contains
   * more than one block, the service uses only the first. If the service can't read the block, for example because it contains a value that
   * isn't valid, it charts the session as if the block were absent and adds a review item with the reason `SESSION_ISSUE` to the first
   * periodontal chart event.
   *
   * @public
   */
  unstructuredContext?: string | undefined;

  /**
   * Structured patient and encounter context for medical code generation.
   *
   * @public
   */
  medicalCodingContext?: MedicalCodingContext | undefined;
}

/**
 * Settings for generating medical codes from the clinical note after the session ends. Medical code generation is in preview release and
 * is subject to change. Medical code generation is available in the US East (N. Virginia) and US West (Oregon) AWS Regions.
 *
 * @public
 */
export interface MedicalCodeGenerationSettings {
  /**
   * Specifies whether to generate medical codes for the session. If you set this to true, the service generates medical codes from the
   * clinical note after the session ends, using your permissions for medical coding, the output Amazon S3 location, and the AWS KMS key.
   * You can set this to true only in a Region where medical code generation is available. To provide a medicalCodingContext, you must set
   * this to true.
   *
   * @public
   */
  enabled: boolean | undefined;
}

/**
 * Settings for actions to perform after the audio stream ends
 *
 * @public
 */
export interface MedicalScribePostStreamActionSettings {
  /**
   * @public
   */
  outputS3Uri: string | undefined;

  /**
   * Settings for clinical note generation
   *
   * @public
   */
  clinicalNoteGenerationSettings: ClinicalNoteGenerationSettings | undefined;

  /**
   * Settings for medical code generation. Medical code generation is in preview release and is subject to change.
   *
   * @public
   */
  medicalCodeGenerationSettings?: MedicalCodeGenerationSettings | undefined;
}

/**
 * An event containing configuration for the Medical Scribe session
 *
 * @public
 */
export interface MedicalScribeConfigurationEvent {
  /**
   * Settings for actions to perform after the stream ends
   *
   * @public
   */
  postStreamActionSettings: MedicalScribePostStreamActionSettings | undefined;

  /**
   * Channel definitions for the audio stream
   *
   * @public
   */
  channelDefinitions?: MedicalScribeChannelDefinition[] | undefined;

  /**
   * Context information about the clinical encounter
   *
   * @public
   */
  encounterContext?: EncounterContext | undefined;
}

/**
 * An event for controlling the Medical Scribe session
 *
 * @public
 */
export interface MedicalScribeSessionControlEvent {
  /**
   * The type of session control event
   *
   * @public
   */
  type?: MedicalScribeSessionControlEventType | undefined;
}

/**
 * Input stream for Medical Scribe containing audio and configuration events
 *
 * @public
 */
export type MedicalScribeInputStream =
  | MedicalScribeInputStream.AudioEventMember
  | MedicalScribeInputStream.BinaryAudioEventMember
  | MedicalScribeInputStream.ConfigurationEventMember
  | MedicalScribeInputStream.SessionControlEventMember
  | MedicalScribeInputStream.$UnknownMember;

/**
 * @public
 */
export namespace MedicalScribeInputStream {
  /**
   * @public
   */
  export interface AudioEventMember {
    audioEvent: MedicalScribeAudioEvent;
    binaryAudioEvent?: never;
    sessionControlEvent?: never;
    configurationEvent?: never;
    $unknown?: never;
  }

  /**
   * An event containing raw binary audio data for the Medical Scribe stream. The audio is sent as a raw binary payload rather than as a
   * base64-encoded value.
   *
   * @public
   */
  export interface BinaryAudioEventMember {
    audioEvent?: never;
    binaryAudioEvent: MedicalScribeBinaryAudioEvent;
    sessionControlEvent?: never;
    configurationEvent?: never;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface SessionControlEventMember {
    audioEvent?: never;
    binaryAudioEvent?: never;
    sessionControlEvent: MedicalScribeSessionControlEvent;
    configurationEvent?: never;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface ConfigurationEventMember {
    audioEvent?: never;
    binaryAudioEvent?: never;
    sessionControlEvent?: never;
    configurationEvent: MedicalScribeConfigurationEvent;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    audioEvent?: never;
    binaryAudioEvent?: never;
    sessionControlEvent?: never;
    configurationEvent?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    audioEvent: (value: MedicalScribeAudioEvent) => T;
    binaryAudioEvent: (value: MedicalScribeBinaryAudioEvent) => T;
    sessionControlEvent: (value: MedicalScribeSessionControlEvent) => T;
    configurationEvent: (value: MedicalScribeConfigurationEvent) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface StartMedicalScribeListeningSessionInput {
  /**
   * The Session identifier
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * The Domain identifier
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * The Subscription identifier
   *
   * @public
   */
  subscriptionId: string | undefined;

  /**
   * The Language Code for the audio in the session
   *
   * @public
   */
  languageCode: MedicalScribeLanguageCode | undefined;

  /**
   * The sample rate of the input audio
   *
   * @public
   */
  mediaSampleRateHertz: number | undefined;

  /**
   * The encoding for the input audio
   *
   * @public
   */
  mediaEncoding: MedicalScribeMediaEncoding | undefined;

  /**
   * @public
   */
  inputStream?: AsyncIterable<MedicalScribeInputStream> | undefined;
}

/**
 * Real-time extraction is in preview release for Amazon Connect Health and is subject to change. To request access to this feature,
 * contact your AWS account team.
 *
 * The session's checklist as of this point in the session. Each event carries every item with its current status, not only the items that
 * changed.
 *
 * @public
 */
export interface MedicalScribeChecklistEvent {
  /**
   * The version of this snapshot. Versions increase within a session and can skip values. Keep the snapshot with the highest version and
   * ignore any event whose version is not higher, including after you reconnect to the session. Versions of checklist events and
   * periodontal chart events are independent.
   *
   * @public
   */
  snapshotVersion: number | undefined;

  /**
   * The checklists for the session. The list is empty when no checklist is active.
   *
   * @public
   */
  checklists: Checklist[] | undefined;
}

/**
 * An item of the periodontal chart that needs the clinician's confirmation.
 *
 * @public
 */
export interface PeriodontalReview {
  /**
   * The reason for review. The following values are valid:
   *
   * - `SITE_NOT_CHARTED`: One or more sites have no reading.
   * - `VALUE_NOT_CHARTED`: A dictated value or charting instruction was not charted, for example because the value was out of range or not
   *   valid at its position.
   * - `READING_COUNT_MISMATCH`: The number of dictated values did not match the number of open sites. The values were charted as dictated.
   * - `LINE_UNCLEAR`: A line of dictation could not be interpreted and was not charted.
   * - `TOOTH_UNCLEAR`: A line of dictation did not identify the tooth and was not charted.
   * - `MISSING_TOOTH_CONFLICT`: The dictation conflicts with a tooth marked as missing.
   * - `MEASUREMENT_NOT_CHARTED`: The dictation included a measurement that the chart does not record, such as plaque, calculus, or the
   *   mucogingival junction.
   * - `SESSION_ISSUE`: The exam setup could not be used and all teeth were assumed to be present, or the earlier chart could not be
   *   restored and charting restarted.
   *
   * @public
   */
  reason: PeriodontalReviewReason | undefined;

  /**
   * The tooth that the item refers to.
   *
   * @public
   */
  toothNumber?: number | undefined;

  /**
   * The probing sites of that tooth that the item refers to.
   *
   * @public
   */
  sites?: PeriodontalSiteName[] | undefined;
}

/**
 * The measurements at one probing site of a tooth.
 *
 * @public
 */
export interface PeriodontalSite {
  /**
   * The probing site. The following values are valid:
   *
   * - `DB`: Distobuccal.
   * - `B`: Buccal.
   * - `MB`: Mesiobuccal.
   * - `DL`: Distolingual.
   * - `L`: Lingual.
   * - `ML`: Mesiolingual.
   *
   * @public
   */
  site: PeriodontalSiteName | undefined;

  /**
   * The probing depth, in millimeters. The value ranges from 0 to 15.
   *
   * @public
   */
  probingDepth?: number | undefined;

  /**
   * The gingival recession, in millimeters. The value ranges from -5 to 15. For example, `-1` represents "plus one."
   *
   * @public
   */
  recession?: number | undefined;

  /**
   * Specifies whether the site bled during probing.
   *
   * @public
   */
  bleeding?: boolean | undefined;

  /**
   * Specifies whether suppuration was present at the site.
   *
   * @public
   */
  suppuration?: boolean | undefined;
}

/**
 * The chart for one tooth.
 *
 * @public
 */
export interface PeriodontalTooth {
  /**
   * The tooth number in the Universal Numbering System. The value ranges from 1 to 32.
   *
   * @public
   */
  toothNumber: number | undefined;

  /**
   * Specifies whether the tooth is missing.
   *
   * @public
   */
  missing: boolean | undefined;

  /**
   * The tooth mobility grade. The value ranges from 0 to 3.
   *
   * @public
   */
  mobility?: number | undefined;

  /**
   * The furcation involvement class. The value ranges from 0 to 3.
   *
   * @public
   */
  furcation?: number | undefined;

  /**
   * The probing sites that have a recorded measurement, in the order `MB`, `B`, `DB`, `ML`, `L`, `DL`.
   *
   * @public
   */
  sites?: PeriodontalSite[] | undefined;
}

/**
 * Real-time extraction is in preview release for Amazon Connect Health and is subject to change. To request access to this feature,
 * contact your AWS account team.
 *
 * The periodontal chart as of this point in the session. Each event carries every tooth charted so far, not only the teeth that changed.
 *
 * @public
 */
export interface MedicalScribePeriodontalChartEvent {
  /**
   * The version of this snapshot. Versions increase within a session and can skip values. Keep the snapshot with the highest version and
   * ignore any event whose version is not higher, including after you reconnect to the session. Versions of checklist events and
   * periodontal chart events are independent.
   *
   * @public
   */
  snapshotVersion: number | undefined;

  /**
   * The teeth that have a recorded value or are marked missing, in ascending `toothNumber` order.
   *
   * @public
   */
  teeth: PeriodontalTooth[] | undefined;

  /**
   * Items that need the clinician's confirmation.
   *
   * @public
   */
  reviewItems?: PeriodontalReview[] | undefined;
}

/**
 * A segment of transcript text with timing and channel information
 *
 * @public
 */
export interface MedicalScribeTranscriptSegment {
  /**
   * The unique identifier for this segment
   *
   * @public
   */
  segmentId?: string | undefined;

  /**
   * The offset from audio start when the audio for this segment begins
   *
   * @public
   */
  audioBeginOffset?: number | undefined;

  /**
   * The offset from audio start when the audio for this segment ends
   *
   * @public
   */
  audioEndOffset?: number | undefined;

  /**
   * Indicates whether this is a partial or final transcript
   *
   * @public
   */
  isPartial?: boolean | undefined;

  /**
   * The channel identifier for this segment
   *
   * @public
   */
  channelId?: string | undefined;

  /**
   * The transcript text content
   *
   * @public
   */
  content?: string | undefined;
}

/**
 * An event containing transcript data from the Medical Scribe stream
 *
 * @public
 */
export interface MedicalScribeTranscriptEvent {
  /**
   * A segment of the transcript
   *
   * @public
   */
  transcriptSegment?: MedicalScribeTranscriptSegment | undefined;
}

/**
 * The output stream of a listening session. It carries transcript events, periodontal chart events, checklist events, and errors.
 *
 * @public
 */
export type MedicalScribeOutputStream =
  | MedicalScribeOutputStream.ChecklistEventMember
  | MedicalScribeOutputStream.InternalFailureExceptionMember
  | MedicalScribeOutputStream.PeriodontalChartEventMember
  | MedicalScribeOutputStream.TranscriptEventMember
  | MedicalScribeOutputStream.ValidationExceptionMember
  | MedicalScribeOutputStream.$UnknownMember;

/**
 * @public
 */
export namespace MedicalScribeOutputStream {
  /**
   * @public
   */
  export interface TranscriptEventMember {
    transcriptEvent: MedicalScribeTranscriptEvent;
    internalFailureException?: never;
    validationException?: never;
    periodontalChartEvent?: never;
    checklistEvent?: never;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface InternalFailureExceptionMember {
    transcriptEvent?: never;
    internalFailureException: InternalServerException;
    validationException?: never;
    periodontalChartEvent?: never;
    checklistEvent?: never;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface ValidationExceptionMember {
    transcriptEvent?: never;
    internalFailureException?: never;
    validationException: ValidationException;
    periodontalChartEvent?: never;
    checklistEvent?: never;
    $unknown?: never;
  }

  /**
   * Real-time extraction is in preview release for Amazon Connect Health and is subject to change. To request access to this feature,
   * contact your AWS account team.
   *
   * A snapshot of the periodontal chart. Amazon Connect Health sends this event only when real-time extraction is enabled for the account
   * and periodontal charting is dictated during the session.
   *
   * @public
   */
  export interface PeriodontalChartEventMember {
    transcriptEvent?: never;
    internalFailureException?: never;
    validationException?: never;
    periodontalChartEvent: MedicalScribePeriodontalChartEvent;
    checklistEvent?: never;
    $unknown?: never;
  }

  /**
   * Real-time extraction is in preview release for Amazon Connect Health and is subject to change. To request access to this feature,
   * contact your AWS account team.
   *
   * A snapshot of the session's checklist. Amazon Connect Health sends this event only when real-time extraction is enabled for the account
   * and the session uses a supported note template.
   *
   * @public
   */
  export interface ChecklistEventMember {
    transcriptEvent?: never;
    internalFailureException?: never;
    validationException?: never;
    periodontalChartEvent?: never;
    checklistEvent: MedicalScribeChecklistEvent;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    transcriptEvent?: never;
    internalFailureException?: never;
    validationException?: never;
    periodontalChartEvent?: never;
    checklistEvent?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    transcriptEvent: (value: MedicalScribeTranscriptEvent) => T;
    internalFailureException: (value: InternalServerException) => T;
    validationException: (value: ValidationException) => T;
    periodontalChartEvent: (value: MedicalScribePeriodontalChartEvent) => T;
    checklistEvent: (value: MedicalScribeChecklistEvent) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface StartMedicalScribeListeningSessionOutput {
  /**
   * The Session identifier
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * The Domain identifier
   *
   * @public
   */
  domainId?: string | undefined;

  /**
   * The Subscription identifier
   *
   * @public
   */
  subscriptionId?: string | undefined;

  /**
   * The Request identifier
   *
   * @public
   */
  requestId?: string | undefined;

  /**
   * The Language Code for the audio in the session
   *
   * @public
   */
  languageCode?: MedicalScribeLanguageCode | undefined;

  /**
   * The sample rate of the input audio
   *
   * @public
   */
  mediaSampleRateHertz?: number | undefined;

  /**
   * The encoding for the input audio
   *
   * @public
   */
  mediaEncoding?: MedicalScribeMediaEncoding | undefined;

  /**
   * The output stream that contains transcript events, periodontal chart events, checklist events, and errors.
   *
   * @public
   */
  responseStream?: AsyncIterable<MedicalScribeOutputStream> | undefined;
}

/**
 * @public
 */
export interface StartPatientInsightsJobRequest {
  /**
   * @public
   */
  domainId: string | undefined;

  /**
   * @public
   */
  patientContext: PatientInsightsPatientContext | undefined;

  /**
   * @public
   */
  insightsContext: InsightsContext | undefined;

  /**
   * @public
   */
  encounterContext: PatientInsightsEncounterContext | undefined;

  /**
   * @public
   */
  userContext: UserContext | undefined;

  /**
   * @public
   */
  inputDataConfig: InputDataConfig | undefined;

  /**
   * @public
   */
  outputDataConfig: OutputDataConfig | undefined;

  /**
   * Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartPatientInsightsJobResponse {
  /**
   * @public
   */
  jobArn: string | undefined;

  /**
   * @public
   */
  jobId: string | undefined;

  /**
   * Date and time the patient insights job was submitted.
   *
   * @public
   */
  creationTime?: Date | undefined;
}

/**
 * @public
 */
export interface SubmitFeedbackRequest {
  /**
   * The unique identifier of the parent Domain.
   *
   * @public
   */
  domainId: string | undefined;

  /**
   * The identifier of the artifact source. For a clinical document, this is the session ID. For a set of medical codes, this is the medical
   * coding job ID.
   *
   * @public
   */
  artifactSourceId: string | undefined;

  /**
   * The unique identifier of the Subscription.
   *
   * @public
   */
  subscriptionId?: string | undefined;

  /**
   * The type of artifact that you submit feedback for. The following values are valid:
   *
   * - CLINICAL_DOC is the clinical document generated for an ambient documentation session.
   * - MEDICAL_CODES is the set of medical codes generated by a medical coding job.
   *
   * @public
   */
  artifactType: FeedbackArtifactType | undefined;

  /**
   * The Amazon Simple Storage Service (Amazon S3) URI of the final artifact that the clinician signed.
   *
   * @public
   */
  signedArtifactS3Uri: string | undefined;

  /**
   * The Amazon S3 URI of the clinical document or set of medical codes that Amazon Connect Health generated.
   *
   * @public
   */
  generatedArtifactS3Uri?: string | undefined;

  /**
   * Optional comments about the feedback.
   *
   * @public
   */
  comments?: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If this token
   * matches a previous request, the service ignores the request but does not return an error.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface SubmitFeedbackResponse {}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * The ARN of the resource to tag
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags to add to the resource
   *
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * The ARN of the resource to untag
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tag keys to remove from the resource
   *
   * @public
   */
  tagKeys: string[] | undefined;
}
