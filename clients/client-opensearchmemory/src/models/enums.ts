// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const BatchGetEventErrorCode = {
  /**
   * You don't have permission to use the space's customer managed AWS KMS key to decrypt the event. To fix it, give the caller
   * `kms:Decrypt` permission on the key, and then retry the event. Corresponds to `AccessDeniedException`.
   */
  ACCESS_DENIED: "ACCESS_DENIED",
  /**
   * The service couldn't read the event. Retry it. Corresponds to `InternalServerException`.
   */
  INTERNAL_SERVER: "INTERNAL_SERVER",
  /**
   * No such event: it doesn't exist, was deleted, or belongs to another actor or session than the one you supplied. Corresponds to
   * `ResourceNotFoundException`.
   */
  RESOURCE_NOT_FOUND: "RESOURCE_NOT_FOUND",
  /**
   * AWS KMS throttled the use of the space's customer managed AWS KMS key to decrypt the event. Retry the event with backoff. Corresponds
   * to `ThrottlingException`.
   */
  THROTTLING: "THROTTLING",
} as const;
/**
 * @public
 */
export type BatchGetEventErrorCode = (typeof BatchGetEventErrorCode)[keyof typeof BatchGetEventErrorCode];

/**
 * @public
 * @enum
 */
export const BlobContentType = {
  JPEG: "image/jpeg",
  /**
   * A PDF document (`application/pdf`).
   */
  PDF: "application/pdf",
  PNG: "image/png",
} as const;
/**
 * @public
 */
export type BlobContentType = (typeof BlobContentType)[keyof typeof BlobContentType];

/**
 * @public
 * @enum
 */
export const MessageRole = {
  /**
   * The agent or model.
   */
  ASSISTANT: "ASSISTANT",
  /**
   * System instructions.
   */
  SYSTEM: "SYSTEM",
  /**
   * The end user.
   */
  USER: "USER",
} as const;
/**
 * @public
 */
export type MessageRole = (typeof MessageRole)[keyof typeof MessageRole];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  /**
   * The query uses a query type that isn't supported.
   */
  DISALLOWED_QUERY_TYPE: "disallowedQueryType",
  /**
   * The field can't be used with this query type.
   */
  FIELD_INDEX_MISMATCH: "fieldIndexMismatch",
  /**
   * A field failed validation.
   */
  FIELD_VALIDATION_FAILED: "fieldValidationFailed",
  /**
   * The pagination token is invalid or past the paging limit.
   */
  INVALID_NEXT_TOKEN: "invalidNextToken",
  /**
   * The query or sort can't be parsed.
   */
  MALFORMED_QUERY_BODY: "malformedQueryBody",
  /**
   * The query or sort uses a field that can't be used there, such as an actor or session field.
   */
  NON_FILTERABLE_FIELD: "nonFilterableField",
  /**
   * Another validation failure, such as an unusable customer managed AWS KMS key.
   */
  OTHER: "other",
  /**
   * The query exceeds a size or count limit: `query` and `sort` together are larger than 64 KB, the query has more than 32 clauses, a value
   * list has more than 100 values, `function_score` has more than 3 decay functions, the query uses more than one distinct neural
   * `query_text`, or the response is too large.
   */
  QUERY_BODY_TOO_LARGE: "queryBodyTooLarge",
  /**
   * A `bool` query nests more than 5 levels deep, or OpenSearch rejects the query for having too many clauses.
   */
  QUERY_NESTING_TOO_DEEP: "queryNestingTooDeep",
  /**
   * Reserved. The service doesn't currently return this reason.
   */
  UNBOUNDED_PATTERN: "unboundedPattern",
  /**
   * The query uses a field that doesn't exist.
   */
  UNKNOWN_FIELD: "unknownField",
  /**
   * Reserved. The service doesn't currently return this reason.
   */
  UNSUPPORTED_FIELD: "unsupportedField",
  /**
   * The request uses a parameter that isn't supported.
   */
  UNSUPPORTED_PARAMETER: "unsupportedParameter",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const MemoryStrategyType = {
  /**
   * Memories extracted with the instructions in the strategy's `extractionPrompt`.
   *
   * Requires `extractionPrompt`.
   */
  CUSTOM: "CUSTOM",
  /**
   * Facts extracted from conversations.
   */
  SEMANTIC: "SEMANTIC",
  /**
   * Summaries of conversations.
   */
  SUMMARY: "SUMMARY",
} as const;
/**
 * @public
 */
export type MemoryStrategyType = (typeof MemoryStrategyType)[keyof typeof MemoryStrategyType];

/**
 * @public
 * @enum
 */
export const SpaceStatus = {
  /**
   * The space is ready to use.
   */
  ACTIVE: "ACTIVE",
  /**
   * The space is being created.
   */
  CREATING: "CREATING",
  /**
   * Not returned: after a space is deleted, `GetSpace` returns `ResourceNotFoundException`.
   */
  DELETED: "DELETED",
  /**
   * The space is being deleted.
   */
  DELETING: "DELETING",
  /**
   * Creating, updating, or deleting the space failed. `statusReason` says why. If creating or updating the space failed, you can delete it.
   * If an update failed, you can also update it again. If deleting it failed, contact AWS Support.
   */
  FAILED: "FAILED",
  /**
   * A change to the space is being applied.
   */
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type SpaceStatus = (typeof SpaceStatus)[keyof typeof SpaceStatus];

/**
 * @public
 * @enum
 */
export const MemoryType = {
  /**
   * Memories extracted with a custom strategy's instructions.
   */
  CUSTOM: "CUSTOM",
  /**
   * Facts extracted from conversations.
   */
  SEMANTIC: "SEMANTIC",
  /**
   * Summaries of conversations.
   */
  SUMMARY: "SUMMARY",
} as const;
/**
 * @public
 */
export type MemoryType = (typeof MemoryType)[keyof typeof MemoryType];

/**
 * @public
 * @enum
 */
export const SortOrder = {
  /**
   * Oldest first.
   */
  ASC: "ASC",
  /**
   * Most recent first.
   */
  DESC: "DESC",
} as const;
/**
 * @public
 */
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];

/**
 * @public
 * @enum
 */
export const MemorySortField = {
  /**
   * Sort by `systemMetadata.createdAt`.
   */
  CREATED_AT: "CREATED_AT",
  /**
   * Sort by `systemMetadata.updatedAt`.
   */
  UPDATED_AT: "UPDATED_AT",
} as const;
/**
 * @public
 */
export type MemorySortField = (typeof MemorySortField)[keyof typeof MemorySortField];

/**
 * @public
 * @enum
 */
export const MetadataMode = {
  /**
   * Merges the supplied entries into the stored metadata. Keys that you don't supply keep their values. An entry whose value is the empty
   * string removes that key.
   */
  MERGE: "MERGE",
  /**
   * Replace the stored metadata with exactly the entries supplied, removing any key not present. The default.
   */
  REPLACE: "REPLACE",
} as const;
/**
 * @public
 */
export type MetadataMode = (typeof MetadataMode)[keyof typeof MetadataMode];
