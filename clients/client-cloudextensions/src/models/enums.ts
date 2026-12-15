// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AccessModeType = {
  /**
   * The extension can read but not modify files.
   */
  READ_ONLY: "READ_ONLY",
  /**
   * The extension can both read and write files.
   */
  READ_WRITE: "READ_WRITE",
} as const;
/**
 * @public
 */
export type AccessModeType = (typeof AccessModeType)[keyof typeof AccessModeType];

/**
 * @public
 * @enum
 */
export const CreateModeType = {
  /**
   * Created files are only visible to the user in effect when the file is created.
   */
  PRIVATE: "PRIVATE",
  /**
   * Created files are visible to any user on the host system.
   */
  PUBLIC: "PUBLIC",
} as const;
/**
 * @public
 */
export type CreateModeType = (typeof CreateModeType)[keyof typeof CreateModeType];

/**
 * @public
 * @enum
 */
export const FormatType = {
  /**
   * The value must be a valid Amazon Resource Name.
   */
  ARN: "arn",
  /**
   * The value must be a valid file path.
   */
  FILEPATH: "filepath",
} as const;
/**
 * @public
 */
export type FormatType = (typeof FormatType)[keyof typeof FormatType];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  /**
   * The request body could not be parsed, or doesn't have the shape the operation expects.
   */
  CANNOT_PARSE: "CANNOT_PARSE",
  /**
   * One or more input fields failed validation.
   */
  FIELD_VALIDATION_FAILED: "FIELD_VALIDATION_FAILED",
  /**
   * The requested operation does not exist.
   */
  UNKNOWN_OPERATION: "UNKNOWN_OPERATION",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const UpdateStrategy = {
  /**
   * Automatically update to newer versions that match the versionSelector.
   */
  AUTOMATIC: "AUTOMATIC",
  /**
   * Do not apply any automatic updates. The version is explicitly set by the user.
   */
  MANUAL: "MANUAL",
} as const;
/**
 * @public
 */
export type UpdateStrategy = (typeof UpdateStrategy)[keyof typeof UpdateStrategy];
