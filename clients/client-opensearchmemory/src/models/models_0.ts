// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  BatchGetEventErrorCode,
  BlobContentType,
  MemorySortField,
  MemoryStrategyType,
  MemoryType,
  MessageRole,
  MetadataMode,
  SortOrder,
  SpaceStatus,
} from "./enums";

/**
 * @public
 */
export interface BatchGetEventInput {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The actor that every requested event must belong to. Omit it to skip this check. The operation reports an event that doesn't match in
   * `errors` as `RESOURCE_NOT_FOUND`.
   *
   * @public
   */
  actorId?: string | undefined;

  /**
   * The session that every requested event must belong to. Omit it to skip this check. The operation reports an event that doesn't match in
   * `errors` as `RESOURCE_NOT_FOUND`.
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * The IDs of the events to get: 1 to 10, without duplicates.
   *
   * @public
   */
  eventIds: string[] | undefined;
}

/**
 * A requested event that the call didn't return, and the reason.
 *
 * @public
 */
export interface BatchGetEventError {
  /**
   * The ID of the requested event.
   *
   * @public
   */
  eventId: string | undefined;

  /**
   * The reason that the call didn't return the event.
   *
   * @public
   */
  errorCode: BatchGetEventErrorCode | undefined;

  /**
   * A human-readable description.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * An object in Amazon S3.
 *
 * @public
 */
export interface S3Location {
  /**
   * The object's S3 URI, for example `s3://bucket/key`. The bucket must be in the space's Region. You need `s3:GetObject` on the object,
   * and `kms:Decrypt` on its key if the object uses SSE-KMS. The event doesn't store the object itself.
   *
   * @public
   */
  uri: string | undefined;
}

/**
 * The source of a blob's content. Set exactly one member. Currently, the only member is `s3Location`.
 *
 * @public
 */
export type BlobSource =
  | BlobSource.S3LocationMember
  | BlobSource.$UnknownMember;

/**
 * @public
 */
export namespace BlobSource {
  /**
   * The S3 object holding the document.
   *
   * @public
   */
  export interface S3LocationMember {
    s3Location: S3Location;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3Location?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3Location: (value: S3Location) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A document stored in Amazon S3, such as a PDF, and its media type.
 *
 * @public
 */
export interface BlobPayload {
  /**
   * The document's media type. Only `application/pdf` is supported. Any other value fails with `ValidationException`.
   *
   * @public
   */
  contentType: BlobContentType | undefined;

  /**
   * The location of the document.
   *
   * @public
   */
  source: BlobSource | undefined;
}

/**
 * The content of a conversation turn.
 *
 * @public
 */
export interface MessageContent {
  /**
   * The text of the turn.
   *
   * @public
   */
  text: string | undefined;
}

/**
 * A conversation turn.
 *
 * @public
 */
export interface Message {
  /**
   * The author of the turn.
   *
   * @public
   */
  role: MessageRole | undefined;

  /**
   * The content of the turn.
   *
   * @public
   */
  content: MessageContent | undefined;
}

/**
 * Conversation turns.
 *
 * @public
 */
export interface UnifiedConversationalObject {
  /**
   * The conversation turns, in order. The order matters for extraction.
   *
   * @public
   */
  messages: Message[] | undefined;
}

/**
 * The source of a conversation. Set exactly one member. Currently, the only member is `object`.
 *
 * @public
 */
export type UnifiedConversationalSource =
  | UnifiedConversationalSource.ObjectMember
  | UnifiedConversationalSource.$UnknownMember;

/**
 * @public
 */
export namespace UnifiedConversationalSource {
  /**
   * The conversation turns.
   *
   * @public
   */
  export interface ObjectMember {
    object: UnifiedConversationalObject;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    object?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    object: (value: UnifiedConversationalObject) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Conversation turns in the service's own format.
 *
 * @public
 */
export interface UnifiedConversational {
  /**
   * The conversation.
   *
   * @public
   */
  source: UnifiedConversationalSource | undefined;
}

/**
 * Conversational content. Exactly one member is set.
 *
 * @public
 */
export type ConversationalPayload =
  | ConversationalPayload.UnifiedMember
  | ConversationalPayload.$UnknownMember;

/**
 * @public
 */
export namespace ConversationalPayload {
  /**
   * Conversation turns in the service's own format.
   *
   * @public
   */
  export interface UnifiedMember {
    unified: UnifiedConversational;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    unified?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    unified: (value: UnifiedConversational) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The source of structured content. Set exactly one member. Currently, the only member is `json`.
 *
 * @public
 */
export type StructuredDataSource =
  | StructuredDataSource.JsonMember
  | StructuredDataSource.$UnknownMember;

/**
 * @public
 */
export namespace StructuredDataSource {
  /**
   * The structured content, as a JSON object of at most 1 MiB when serialized as UTF-8, nested at most 10 levels deep.
   *
   * @public
   */
  export interface JsonMember {
    json: __DocumentType;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    json?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    json: (value: __DocumentType) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Structured content, as a JSON object.
 *
 * @public
 */
export interface StructuredDataPayload {
  /**
   * The structured content.
   *
   * @public
   */
  source: StructuredDataSource | undefined;
}

/**
 * The event content. Exactly one member must be set.
 *
 * @public
 */
export type EventPayload =
  | EventPayload.BlobMember
  | EventPayload.ConversationalMember
  | EventPayload.StructuredDataMember
  | EventPayload.$UnknownMember;

/**
 * @public
 */
export namespace EventPayload {
  /**
   * Conversation turns.
   *
   * @public
   */
  export interface ConversationalMember {
    conversational: ConversationalPayload;
    structuredData?: never;
    blob?: never;
    $unknown?: never;
  }

  /**
   * Structured (non-conversational) content, for example a deployment result that an agent should remember.
   *
   * @public
   */
  export interface StructuredDataMember {
    conversational?: never;
    structuredData: StructuredDataPayload;
    blob?: never;
    $unknown?: never;
  }

  /**
   * A document stored in Amazon S3, such as a PDF.
   *
   * @public
   */
  export interface BlobMember {
    conversational?: never;
    structuredData?: never;
    blob: BlobPayload;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    conversational?: never;
    structuredData?: never;
    blob?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    conversational: (value: ConversationalPayload) => T;
    structuredData: (value: StructuredDataPayload) => T;
    blob: (value: BlobPayload) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * An event, including its payload.
 *
 * @public
 */
export interface Event {
  /**
   * The event's ID.
   *
   * @public
   */
  eventId: string | undefined;

  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ID of the actor the event belongs to.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The ID of the session the event belongs to.
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * The event's content, as submitted to `CreateEvent`.
   *
   * @public
   */
  payload: EventPayload | undefined;

  /**
   * The event's metadata tags, as supplied to `CreateEvent`. May be empty.
   *
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * The time the event occurred.
   *
   * @public
   */
  eventTimestamp: Date | undefined;
}

/**
 * @public
 */
export interface BatchGetEventOutput {
  /**
   * The events found, in the order that you requested their IDs.
   *
   * @public
   */
  events: Event[] | undefined;

  /**
   * An entry for each requested event that the call didn't return. Empty when the call returned every event.
   *
   * @public
   */
  errors: BatchGetEventError[] | undefined;
}

/**
 * Information about a request field that failed validation.
 *
 * @public
 */
export interface ValidationExceptionField {
  /**
   * The field name.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A message that describes why the field failed validation.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface CreateEventInput {
  /**
   * The ID of the space that owns the event, for example `sp-02864597b164`.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ID of the actor (end user or agent) that the event belongs to.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The session the event belongs to. Send every event of one conversation with the same session ID, so that `SUMMARY` strategies summarize
   * the conversation as one session. If you omit it, the service generates a session ID and returns it.
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * When the event occurred. The default is the time that the service receives the request.
   *
   * @public
   */
  eventTimestamp?: Date | undefined;

  /**
   * The event content. Set exactly one union member.
   *
   * @public
   */
  payload: EventPayload | undefined;

  /**
   * Metadata tags to store with the event. Memories derived from the event carry the same tags. Keys that begin with `x-amz-`, the keys
   * `documentS3Source` and `documentS3Url`, and other keys that the service uses internally are reserved: a request that sets one fails
   * with `ValidationException`, and the message names the key.
   *
   * A space can use at most 50 distinct metadata keys across all of its events and memories. A request that would add a key beyond that
   * fails with `ValidationException`. Reuse an existing key instead.
   *
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * A unique, case-sensitive identifier that makes the request idempotent. Within 2 hours of the first request, a retry with the same token
   * and the same request, including the same `sessionId`, returns the same event. If you omit `sessionId`, the service generates a new one
   * on each attempt, so a retry fails with `ConflictException`. Reusing the token with different request content also fails with
   * `ConflictException`. `eventTimestamp` isn't compared. After 2 hours, the token starts a new event.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Specifies whether to extract memories from this event. The default is `true`. Set it to `false` to store the event without extraction:
   * the service skips strategies that infer memories, and still indexes the event's turns for `SearchEvents`. A document submitted as a
   * `blob` is still extracted.
   *
   * @public
   */
  infer?: boolean | undefined;
}

/**
 * The stored event's identifiers. Call `GetEvent` for the payload.
 *
 * @public
 */
export interface EventDetail {
  /**
   * The event's ID, assigned by the service. Use it with `GetEvent` and `DeleteEvent`.
   *
   * @public
   */
  eventId: string | undefined;

  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ID of the actor the event belongs to.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The ID of the session the event belongs to, including one the service generated.
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * When the event occurred: the value supplied, or the time the request was received.
   *
   * @public
   */
  eventTimestamp: Date | undefined;
}

/**
 * @public
 */
export interface CreateEventOutput {
  /**
   * The stored event's identifiers: its ID, session, and timestamp.
   *
   * @public
   */
  event: EventDetail | undefined;
}

/**
 * The request for `CreateMemory`.
 *
 * @public
 */
export interface CreateMemoryInput {
  /**
   * The ID of the space that owns the memory, for example `sp-02864597b164`.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The name of the strategy that the memory belongs to. The space must already declare the strategy, and the memory's type comes from that
   * strategy. The name must be 1 to 64 characters: letters, digits, periods, hyphens, and underscores, starting with a letter or digit.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The memory text, stored and embedded as provided.
   *
   * @public
   */
  content: string | undefined;

  /**
   * The actor (end user or agent) that owns the memory.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The session that the memory belongs to. If you omit it, the service generates a session ID and returns it.
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * Metadata tags to store with the memory. Keys that begin with `x-amz-`, the key `documentS3Source`, and other keys that the service uses
   * internally are reserved: a request that sets one fails with `ValidationException`, and the message names the key.
   *
   * A space can use at most 50 distinct metadata keys across all of its events and memories. A request that would add a key beyond that
   * fails with `ValidationException`. Reuse an existing key instead.
   *
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * A unique, case-sensitive identifier that makes the request idempotent. Within 2 hours of the first request, a retry with the same token
   * returns the same `memoryId` instead of creating a second memory. Reusing the token with a different `name`, `content`, `metadata`,
   * `actorId`, or `sessionId` fails with `ConflictException`. If you omit `sessionId`, a retry with the same token gets the same session.
   * If you omit the token, each call creates a new memory.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The memory as `CreateMemory` acknowledges it: its identifiers. The memory isn't searchable yet when the call returns.
 *
 * @public
 */
export interface CreateMemoryDetail {
  /**
   * The final ID of the memory. Until the memory is indexed, `GetMemory`, `UpdateMemory`, and `DeleteMemory` return
   * `ResourceNotFoundException` for it.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The name of the strategy the memory belongs to.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The ID of the actor the memory belongs to.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The ID of the session the memory belongs to, including one the service generated.
   *
   * @public
   */
  sessionId: string | undefined;
}

/**
 * The acknowledged memory. It isn't searchable yet when the call returns.
 *
 * @public
 */
export interface CreateMemoryOutput {
  /**
   * The memory, identified but not yet indexed.
   *
   * @public
   */
  memory: CreateMemoryDetail | undefined;
}

/**
 * Encryption settings for a space.
 *
 * @public
 */
export interface EncryptionConfiguration {
  /**
   * The ARN of a customer managed AWS KMS key that encrypts the space's data. The key must be an enabled symmetric encryption key in the
   * space's Region, and you need permission to create grants on it (`kms:CreateGrant`). Otherwise, the request fails with
   * `ValidationException` or `AccessDeniedException`.
   *
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * Settings for a memory strategy. The defaults described here apply when you create a strategy. In `UpdateSpace`, a member you omit for a
 * kept strategy keeps its current value.
 *
 * @public
 */
export interface MemoryStrategyConfiguration {
  /**
   * Instructions that define what a `CUSTOM` strategy extracts, up to 30,720 characters. Required for a `CUSTOM` strategy: `CreateSpace`
   * and `UpdateSpace` fail with `ValidationException` if a `CUSTOM` strategy has none.
   *
   * Only `CUSTOM` strategies use it. `SEMANTIC` and `SUMMARY` strategies always extract with the service's built-in instructions: the
   * service accepts and stores a prompt on them, and `GetSpace` returns it, but extraction doesn't use it.
   *
   * @public
   */
  extractionPrompt?: string | undefined;

  /**
   * Extract once this many messages have accumulated, from 1 to 1000. Lower values extract more often, in smaller batches. The default
   * is 12.
   *
   * Messages accumulate until the first of `extractEveryNMessages`, `extractEveryNTokens`, and `idleTimeoutSeconds` is reached. The service
   * then extracts them together in one pass.
   *
   * @public
   */
  extractEveryNMessages?: number | undefined;

  /**
   * Extract once this many tokens of conversation have accumulated, from 1 to 80,000, however few messages that takes. Use it to bound how
   * much text one extraction call carries when message sizes vary widely. Omit it to bound a batch only by `extractEveryNMessages`,
   * `idleTimeoutSeconds`, and the service's maximum batch size.
   *
   * @public
   */
  extractEveryNTokens?: number | undefined;

  /**
   * Extract what has accumulated once the conversation has been idle for this many seconds, from 1 to 86,400. The default is 60. This is
   * what extracts the end of a conversation that stops. Raise it when the pauses in your conversations are longer than that, so that one
   * exchange isn't split across several extraction passes.
   *
   * @public
   */
  idleTimeoutSeconds?: number | undefined;

  /**
   * How many of the strategy's stored memories that are most relevant to the conversation to include in the extraction prompt, from 0 to
   * 20, to improve extraction and reduce duplicates. If you omit this or set it to 0, the service uses its default (see
   * `extractionSeedRecentN`). When this and `extractionSeedRecentN` are both set, the two sets of memories are combined without duplicates.
   *
   * @public
   */
  extractionSeedTopK?: number | undefined;

  /**
   * How many of the strategy's most recent stored memories to include in the extraction prompt, from 0 to 20. If you omit this or set it to
   * 0, the service uses its default: no seeding for most strategy types, and the 10 most recent memories for a `SUMMARY` strategy when
   * neither seed setting is given. When this and `extractionSeedTopK` are both set, the two sets of memories are combined without
   * duplicates.
   *
   * @public
   */
  extractionSeedRecentN?: number | undefined;

  /**
   * Specifies whether the strategy consolidates memories. With consolidation, each new memory is compared with similar stored memories, and
   * the service adds it, updates a stored memory, or skips it, so duplicate or contradicting facts don't accumulate. Without it, every
   * extracted memory is stored as a new memory, which costs less and keeps a full history.
   *
   * When omitted, the default depends on the strategy's type: on for `SEMANTIC` and `SUMMARY`, off for `CUSTOM`.
   *
   * @public
   */
  consolidationEnabled?: boolean | undefined;
}

/**
 * A memory strategy: how a space extracts one kind of memory from its events.
 *
 * @public
 */
export interface MemoryStrategy {
  /**
   * The type of memory the strategy extracts.
   *
   * @public
   */
  type: MemoryStrategyType | undefined;

  /**
   * A name for the strategy, unique within the space. Omit it to have the service generate one from the type, for example `semantic_1`. The
   * name must be 1 to 64 characters: letters, digits, periods, hyphens, and underscores, starting with a letter or digit. A strategy's name
   * can't be changed, and the strategy's memories are stored under it: a strategy added under a new name starts with no memories.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * A description of the strategy.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Settings for the strategy. When you create a strategy, omit it to use the defaults for the strategy's type.
   *
   * A `CUSTOM` strategy must set `extractionPrompt`.
   *
   * @public
   */
  configuration?: MemoryStrategyConfiguration | undefined;
}

/**
 * A tag: a key-value pair that you attach to a space.
 *
 * @public
 */
export interface Tag {
  /**
   * The key of the tag.
   *
   * @public
   */
  key: string | undefined;

  /**
   * The value of the tag.
   *
   * @public
   */
  value: string | undefined;
}

/**
 * @public
 */
export interface CreateSpaceRequest {
  /**
   * A name for the space, unique within your account in the Region. If another space already has the name, the request fails with
   * `ConflictException`.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The memory strategies that extract memories from the space's events: up to 10 strategies, each with a name that is unique within the
   * space.
   *
   * Optional. Omit it, or send an empty list, to create a space with no memory strategies. Such a space stores the conversation events you
   * send it and returns them through `SearchEvents` and `ListEvents`, but extracts no memories and has none to search. You can add
   * strategies later with `UpdateSpace`.
   *
   * The serialized list can be at most 384 KiB.
   *
   * @public
   */
  memoryStrategies?: MemoryStrategy[] | undefined;

  /**
   * How many days the space keeps each event, from 1 to 365. The default is 90.
   *
   * @public
   */
  eventExpiryDays?: number | undefined;

  /**
   * How many days the space keeps each memory, from 0 to 3650, counted from when the service writes the memory. Updating a memory with
   * `UpdateMemory` doesn't restart the count. 0 means memories never expire. If you omit it, memories never expire.
   *
   * Searches and lists leave out a memory past its expiry, and reading, updating, or deleting it returns `ResourceNotFoundException`.
   *
   * @public
   */
  memoryExpiryDays?: number | undefined;

  /**
   * The model that extracts and consolidates memories for every strategy in the space, as an Amazon Bedrock model ID without an
   * inference-profile prefix: `anthropic.claude-opus-5-5` or `anthropic.claude-haiku-5-5`. Another value fails with `ValidationException`,
   * and the message lists the supported IDs. Omit it to use the service default, which can change over time and isn't returned by
   * `GetSpace`. Setting a value pins the model.
   *
   * @public
   */
  extractionModelId?: string | undefined;

  /**
   * The AWS KMS key that encrypts the space's data. Omit it, or omit its `kmsKeyArn`, to use an AWS owned key. You can't change the key
   * after you create the space.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * The tags to add to the space.
   *
   * @public
   */
  tags?: Tag[] | undefined;

  /**
   * A unique, case-sensitive identifier that makes the request idempotent. A retry with the same token and the same parameters within 2
   * hours returns the space that the first request created, instead of creating another. Reusing the token with different parameters, or
   * while the first request is still in progress, fails with `ConflictException`.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateSpaceResponse {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the space.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the space.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The status of the space: `CREATING`.
   *
   * @public
   */
  status: SpaceStatus | undefined;

  /**
   * When the space was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface DeleteEventInput {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ID of the event to delete.
   *
   * @public
   */
  eventId: string | undefined;

  /**
   * The actor that the event must belong to. Omit it to skip this check. If it doesn't match the stored event, the call fails with
   * `ResourceNotFoundException`, as if the event did not exist.
   *
   * @public
   */
  actorId?: string | undefined;

  /**
   * The session that the event must belong to. Omit it to skip this check. If it doesn't match the stored event, the call fails with
   * `ResourceNotFoundException`, as if the event did not exist.
   *
   * @public
   */
  sessionId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteEventOutput {
  /**
   * The ID of the deleted event.
   *
   * @public
   */
  eventId: string | undefined;
}

/**
 * @public
 */
export interface DeleteMemoryInput {
  /**
   * The ID of the space that owns the memory.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ID of the memory to delete.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The ID of the actor that the memory must belong to. Omit it to skip this check. If it doesn't match the stored memory, the call fails
   * with `ResourceNotFoundException`, as if the memory did not exist.
   *
   * @public
   */
  actorId?: string | undefined;

  /**
   * The name of the strategy that the memory must belong to. Omit it to skip this check. If it doesn't match the stored memory, the call
   * fails with `ResourceNotFoundException`, as if the memory did not exist.
   *
   * @public
   */
  strategyName?: string | undefined;
}

/**
 * @public
 */
export interface DeleteMemoryOutput {
  /**
   * The ID of the deleted memory.
   *
   * @public
   */
  memoryId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSpaceRequest {
  /**
   * The ID of the space to delete.
   *
   * @public
   */
  spaceId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSpaceResponse {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The status of the space: `DELETING`.
   *
   * @public
   */
  status: SpaceStatus | undefined;
}

/**
 * System-generated provenance for a memory or event: the owning actor and session, and the creation and last-update timestamps.
 * `SearchMemories`, `SearchEvents`, `ListMemories`, and `GetMemory` return the same block.
 *
 * `ListMemories` and `GetMemory` always return `createdAt` and `updatedAt`. The search operations return what is recorded and omit the
 * block when nothing is.
 *
 * In a query, the timestamps are `system_metadata.created_at` and `system_metadata.updated_at`. Scope by owner with the top-level
 * parameters (`actorId` on the search operations, `actorIds` on `ListMemories`) and `sessionIds` (`SearchEvents` and `ListMemories`). The
 * search operations reject actor and session fields inside the query or sort.
 *
 * @public
 */
export interface SystemMetadata {
  /**
   * The owning actor. Absent when none was recorded.
   *
   * @public
   */
  actorId?: string | undefined;

  /**
   * The owning session. Absent when none was recorded.
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * When the record was created. Always present on `ListMemories` and `GetMemory`. It can be absent from search results.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * When the record was last updated. Equals `createdAt` for a record that has never been updated, and always for a `SearchEvents` result.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * A `SearchEvents` result: the matching chunk of an event and its provenance. Unlike `EventSummary` from `ListEvents`, it has a relevance
 * score and the matched content, but not the full payload.
 *
 * @public
 */
export interface EventSearchSummary {
  /**
   * The ID of the event that the chunk belongs to. Use it with `GetEvent` or `DeleteEvent`.
   *
   * @public
   */
  eventId: string | undefined;

  /**
   * The relevance score of the result. A higher score is more relevant. Scores aren't normalized to a fixed range and can be greater than
   * 1, so use them only to order results.
   *
   * @public
   */
  score?: number | undefined;

  /**
   * Provenance for the chunk: the owning actor and session, and when it was created and last updated. It is the same block that
   * `ListMemories` and `SearchMemories` return. Event chunks are never modified, so `updatedAt` always equals `createdAt`.
   *
   * Absent when the service has no provenance for the chunk.
   *
   * @public
   */
  systemMetadata?: SystemMetadata | undefined;

  /**
   * The event's metadata tags. All values are strings. In a query, filter on a tag as `metadata.<key>`.
   *
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * The text of the matching chunk.
   *
   * @public
   */
  matchedContent?: string | undefined;
}

/**
 * A summary of an event, as returned by `ListEvents`. It doesn't include the payload.
 *
 * @public
 */
export interface EventSummary {
  /**
   * The event's ID.
   *
   * @public
   */
  eventId: string | undefined;

  /**
   * The event's metadata tags, as supplied to `CreateEvent`. May be empty.
   *
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * The time the event occurred.
   *
   * @public
   */
  eventTimestamp: Date | undefined;
}

/**
 * @public
 */
export interface GetEventInput {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The event's ID, as returned by `CreateEvent`, `ListEvents`, or `SearchEvents`.
   *
   * @public
   */
  eventId: string | undefined;

  /**
   * The actor the event must belong to. Omit it to skip this check. If it doesn't match the stored event, the call fails with
   * `ResourceNotFoundException`, as if the event did not exist.
   *
   * @public
   */
  actorId?: string | undefined;

  /**
   * The session the event must belong to. Omit it to skip this check. If it doesn't match the stored event, the call fails with
   * `ResourceNotFoundException`, as if the event did not exist.
   *
   * @public
   */
  sessionId?: string | undefined;
}

/**
 * @public
 */
export interface GetEventOutput {
  /**
   * The event, including its payload.
   *
   * @public
   */
  event: Event | undefined;
}

/**
 * @public
 */
export interface GetMemoryInput {
  /**
   * The ID of the space that holds the memory.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The memory's ID, as returned by `SearchMemories` or `ListMemories`.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The ID of the actor the memory must belong to. Omit it to skip this check. If it doesn't match the stored memory, the call fails with
   * `ResourceNotFoundException`, as if the memory did not exist.
   *
   * @public
   */
  actorId?: string | undefined;

  /**
   * The name of the strategy the memory must belong to. Omit it to skip this check. If it doesn't match the stored memory, the call fails
   * with `ResourceNotFoundException`, as if the memory did not exist.
   *
   * @public
   */
  strategyName?: string | undefined;
}

/**
 * A memory, as returned by `GetMemory` and `UpdateMemory`. Unlike `MemoryListSummary` it includes `content`, and unlike
 * `MemorySearchSummary` it has no relevance score.
 *
 * @public
 */
export interface Memory {
  /**
   * The memory's ID, assigned by the service.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The memory type.
   *
   * @public
   */
  memoryType: MemoryType | undefined;

  /**
   * The name of the strategy the memory belongs to, for example `user-facts`. A space can hold several strategies of the same type, so this
   * tells them apart. Absent when the memory's strategy is no longer declared on the space, for example right after the strategy is
   * deleted.
   *
   * @public
   */
  strategyName?: string | undefined;

  /**
   * The memory text.
   *
   * @public
   */
  content: string | undefined;

  /**
   * Provenance for the memory: the owning actor and session, and when it was created and last updated. Always present. `updatedAt` equals
   * `createdAt` for a memory that has never been updated.
   *
   * @public
   */
  systemMetadata: SystemMetadata | undefined;

  /**
   * The memory's metadata tags. All values are strings. May be empty.
   *
   * @public
   */
  metadata?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetMemoryOutput {
  /**
   * The memory. Always present: a memory that doesn't exist returns `ResourceNotFoundException`.
   *
   * @public
   */
  memory: Memory | undefined;
}

/**
 * @public
 */
export interface GetSpaceRequest {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;
}

/**
 * @public
 */
export interface GetSpaceResponse {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the space.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the space.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The status of the space.
   *
   * @public
   */
  status: SpaceStatus | undefined;

  /**
   * Details about why the space is `FAILED`. Read it only when `status` is `FAILED`: it can still hold the reason for an earlier failure.
   *
   * @public
   */
  statusReason?: string | undefined;

  /**
   * When the space was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The space's memory strategies, including the names the service generated for strategies created without one. Empty for a space that has
   * no memory strategies.
   *
   * @public
   */
  memoryStrategies?: MemoryStrategy[] | undefined;

  /**
   * How many days the space keeps each event. Absent when it was never set, in which case the default of 90 days applies.
   *
   * @public
   */
  eventExpiryDays?: number | undefined;

  /**
   * How many days the space keeps each memory. 0 means memories never expire. Absent when it was never set, in which case memories never
   * expire.
   *
   * @public
   */
  memoryExpiryDays?: number | undefined;

  /**
   * The model that extracts and consolidates memories for the space. Absent when it was never set, in which case the service default
   * applies.
   *
   * @public
   */
  extractionModelId?: string | undefined;

  /**
   * The AWS KMS key the space was created with. Absent when the space uses an AWS owned key.
   *
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;
}

/**
 * @public
 */
export interface ListEventsInput {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The actor whose events to list.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The session whose events to list. To find events across sessions, use `SearchEvents`.
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * Inclusive upper bound on `eventTimestamp`: only events at or before this time are returned. Omit for no upper bound.
   *
   * @public
   */
  eventTimestampBefore?: Date | undefined;

  /**
   * Inclusive lower bound on `eventTimestamp`: only events at or after this time are returned. Omit for no lower bound.
   *
   * If it's later than `eventTimestampBefore`, the request fails with `ValidationException`.
   *
   * @public
   */
  eventTimestampAfter?: Date | undefined;

  /**
   * The order of the results by `eventTimestamp`: `ASC` or `DESC`. The default is `DESC`, most recent first.
   *
   * @public
   */
  sortOrder?: SortOrder | undefined;

  /**
   * Returns only events whose metadata contains every one of these key-value pairs. Omit, or leave empty, for no metadata filter. The
   * service applies the filter after it reads events, so a page can hold fewer than `maxResults` events, or none, and still return a
   * `nextToken`. Keep paging until `nextToken` is absent.
   *
   * @public
   */
  metadataFilters?: Record<string, string> | undefined;

  /**
   * The maximum number of events to return, from 1 to 100. The default is 20.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of
   * results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEventsOutput {
  /**
   * The events, without their payloads. Call `GetEvent` for an event's payload.
   *
   * @public
   */
  events: EventSummary[] | undefined;

  /**
   * The token for the next set of results. Absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A memory type and, optionally, specific strategy names of that type. A space can hold several strategies of the same type, so the type
 * and its names are given together.
 *
 * @public
 */
export interface StrategySelector {
  /**
   * The memory type to search or list.
   *
   * @public
   */
  memoryType: MemoryType | undefined;

  /**
   * Specific strategy names of `memoryType`. Omit it to include every strategy of that type.
   *
   * @public
   */
  memoryStrategyNames?: string[] | undefined;
}

/**
 * @public
 */
export interface ListMemoriesInput {
  /**
   * The space whose memories to list.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The strategies to list, as selectors. A selector without `memoryStrategyNames` lists every strategy of its type, and omitting
   * `memoryStrategies` lists every strategy in the space. A name that is not a declared strategy of that type fails with
   * `ValidationException`.
   *
   * @public
   */
  memoryStrategies?: StrategySelector[] | undefined;

  /**
   * Lists only memories owned by one of these actors. Combined with `sessionIds` by AND: a memory must match both filters when both are
   * given. Omit for no actor filter. An empty list fails validation. A memory stored without an actor never matches an actor filter.
   *
   * @public
   */
  actorIds?: string[] | undefined;

  /**
   * Lists only memories from one of these sessions. Combined with `actorIds` by AND. Omit for no session filter. An empty list fails
   * validation. A memory stored without a session never matches a session filter.
   *
   * @public
   */
  sessionIds?: string[] | undefined;

  /**
   * The timestamp to sort by, as returned in `systemMetadata`: `CREATED_AT` (the default) or `UPDATED_AT`.
   *
   * @public
   */
  sortBy?: MemorySortField | undefined;

  /**
   * The sort order: `ASC` or `DESC`. The default is `DESC`, most recent first.
   *
   * @public
   */
  sortOrder?: SortOrder | undefined;

  /**
   * The maximum number of memories to return, from 1 to 100. The default is 20.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of
   * results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of a memory, as returned by `ListMemories`: its ID, type, provenance, and tags. It doesn't include `content`. Call
 * `GetMemory` for the full memory.
 *
 * @public
 */
export interface MemoryListSummary {
  /**
   * The memory's ID, assigned by the service. IDs are opaque, can contain hyphens and underscores, and can be up to 512 characters long.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The memory type.
   *
   * @public
   */
  memoryType: MemoryType | undefined;

  /**
   * The name of the strategy the memory belongs to, for example `user-facts`: the strategy `memoryStrategies` selects on in `ListMemories`.
   * Absent when the memory's strategy is no longer declared on the space, for example right after the strategy is deleted.
   *
   * @public
   */
  strategyName?: string | undefined;

  /**
   * Provenance for the memory: the owning actor and session, and when it was created and last updated. Always present, with both
   * timestamps.
   *
   * @public
   */
  systemMetadata: SystemMetadata | undefined;

  /**
   * The memory's metadata tags. All values are strings.
   *
   * @public
   */
  metadata?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListMemoriesOutput {
  /**
   * The memories, in the requested order. Empty when there are none.
   *
   * @public
   */
  memories: MemoryListSummary[] | undefined;

  /**
   * The token for the next set of results. Absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSpacesRequest {
  /**
   * The maximum number of spaces to return, from 1 to 100. The default is 100.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of
   * results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of a space, as returned by `ListSpaces`.
 *
 * @public
 */
export interface SpaceSummary {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the space.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the space.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The status of the space.
   *
   * @public
   */
  status: SpaceStatus | undefined;

  /**
   * When the space was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface ListSpacesResponse {
  /**
   * The spaces.
   *
   * @public
   */
  spaces: SpaceSummary[] | undefined;

  /**
   * The token for the next set of results. Absent when there are no more results.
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
   * The Amazon Resource Name (ARN) of the space.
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
   * The tags for the space.
   *
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * A `SearchMemories` result: a matching memory and its relevance score.
 *
 * @public
 */
export interface MemorySearchSummary {
  /**
   * The memory's ID, assigned by the service. Always present.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The memory type of the result.
   *
   * @public
   */
  memoryType?: MemoryType | undefined;

  /**
   * The name of the strategy the memory belongs to, for example `user-facts`: the strategy `memoryStrategies` selects on in
   * `SearchMemories`. Absent when the memory's strategy is no longer declared on the space, for example right after the strategy is
   * deleted.
   *
   * @public
   */
  strategyName?: string | undefined;

  /**
   * The memory text.
   *
   * @public
   */
  content?: string | undefined;

  /**
   * The relevance score of the result. A higher score is more relevant. Scores aren't normalized to a fixed range and can be greater than
   * 1, so use them only to order results.
   *
   * @public
   */
  score?: number | undefined;

  /**
   * Provenance for the memory: the actor and session that own it, and when it was created and last updated. It is the same block that
   * `ListMemories`, `GetMemory`, and `SearchEvents` return.
   *
   * In a query, filter or sort on the timestamps as `system_metadata.created_at` and `system_metadata.updated_at`. Scope by owner with the
   * top-level `actorId`, not in the query. Searching memories doesn't filter by session.
   *
   * Absent when the service has no provenance for the memory.
   *
   * @public
   */
  systemMetadata?: SystemMetadata | undefined;

  /**
   * The memory's metadata tags. All values are strings. In a query, filter on a tag as `metadata.<key>`.
   *
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * The IDs of the events the memory was derived from, without duplicates. Use them with `GetEvent` or `BatchGetEvent`, or to search those
   * events' content with `SearchEvents` by filtering on `event_ids` in the query. Absent for a memory created directly with `CreateMemory`.
   * A memory can be derived from several events. The service sets this value.
   *
   * @public
   */
  sourceEventIds?: string[] | undefined;
}

/**
 * @public
 */
export interface SearchEventsInput {
  /**
   * The space whose events to search. Use `actorId` and `sessionIds` to narrow the search within it.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The actor whose events to search (exact match). Required: every search covers exactly one actor, and an event stored without an actor
   * is never returned. Narrow the search further with `sessionIds`, combined by AND. This is the only way to filter by actor: a query that
   * references `system_metadata.actor_id` fails with `ValidationException` (reason `nonFilterableField`).
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * Returns only events from one of these sessions (exact match). Combined with `actorId` by AND. Omit for no session filter. An empty list
   * fails validation. An event stored without a session never matches a session filter. This is the only way to filter by session: a query
   * that references `system_metadata.session_id` fails with `ValidationException` (reason `nonFilterableField`).
   *
   * @public
   */
  sessionIds?: string[] | undefined;

  /**
   * The query: a subset of the OpenSearch Query DSL (see `SearchQuery`), validated by the same rules as on `SearchMemories`. Query event
   * text as `text` and embeddings as `vector`. A search covers both conversation turns and chunks of documents submitted as a `blob`. You
   * can't use actor and session fields here. Use the top-level `actorId` and `sessionIds`.
   *
   * To search only the content of particular events, filter on `event_ids` with `term` or `terms`, for example with the `sourceEventIds`
   * that a `SearchMemories` result returns. A `terms` clause on `event_ids` can list up to 10 event IDs. More IDs fail with
   * `ValidationException` (reason `queryBodyTooLarge`). You can use `event_ids` only in `term`, `terms`, and `exists` queries.
   *
   * @public
   */
  query: __DocumentType | undefined;

  /**
   * The sort order (see `SearchSort`). Omit to return the most relevant events first.
   *
   * @public
   */
  sort?: __DocumentType | undefined;

  /**
   * The maximum number of events to return, from 1 to 100. The default is 20.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of
   * results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface SearchEventsOutput {
  /**
   * The matching event chunks, in the order `sort` requests, or most relevant first when it has none. Empty when nothing matches. Each
   * result is the matching chunk of an event. Call `GetEvent` for the whole event.
   *
   * @public
   */
  events: EventSearchSummary[] | undefined;

  /**
   * The token for the next set of results. Absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface SearchMemoriesInput {
  /**
   * The space to search. Use `actorId` to narrow the search within it.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The strategies to search, as a list of selectors. Each selector names a memory type and, optionally, specific strategy names of that
   * type. A space can hold several strategies of the same type. A selector without `memoryStrategyNames` searches every strategy of its
   * type, and omitting `memoryStrategies` searches every strategy in the space. A name that is not a declared strategy of that type fails
   * with `ValidationException`.
   *
   * @public
   */
  memoryStrategies?: StrategySelector[] | undefined;

  /**
   * The actor whose memories to search (exact match). Required: every search covers exactly one actor, and a memory stored without an actor
   * is never returned. This is the only way to filter by actor: a query that references `system_metadata.actor_id` fails with
   * `ValidationException` (reason `nonFilterableField`).
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The query: a subset of the OpenSearch Query DSL (see `SearchQuery`). You can't use the actor and session fields
   * `system_metadata.actor_id` and `system_metadata.session_id` here. Use the top-level `actorId` to filter by actor. Searching memories
   * doesn't filter by session.
   *
   * @public
   */
  query: __DocumentType | undefined;

  /**
   * The sort order (see `SearchSort`). Omit to return the most relevant memories first.
   *
   * @public
   */
  sort?: __DocumentType | undefined;

  /**
   * The maximum number of memories to return, from 1 to 100. The default is 20.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of
   * results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface SearchMemoriesOutput {
  /**
   * The matching memories, in the order `sort` requests, or most relevant first when it has none. Empty when nothing matches.
   *
   * @public
   */
  memories: MemorySearchSummary[] | undefined;

  /**
   * The token for the next set of results. Absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateMemoryInput {
  /**
   * The ID of the space that owns the memory, for example `sp-02864597b164`.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ID of the memory to update.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * Replacement memory text. Supplying it re-embeds the memory. Omit to leave the text unchanged.
   *
   * @public
   */
  content?: string | undefined;

  /**
   * The metadata tags to apply. By default this map replaces the stored metadata, and any key not present is removed. Set `metadataMode` to
   * `MERGE` to keep the keys you don't supply. Limits apply to the resulting metadata, not to the request. Keys that begin with `x-amz-`
   * and the key `documentS3Source` are reserved: a request that sets one fails with `ValidationException`.
   *
   * A space can use at most 50 distinct metadata keys across all of its events and memories. A request that would add a key beyond that
   * fails with `ValidationException`. Reuse an existing key instead.
   *
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * How `metadata` combines with what is stored. The default is `REPLACE`.
   *
   * @public
   */
  metadataMode?: MetadataMode | undefined;

  /**
   * The ID of the actor that the memory must belong to. Omit it to skip this check. If it doesn't match the stored memory, the call fails
   * with `ResourceNotFoundException`, as if the memory did not exist.
   *
   * @public
   */
  actorId?: string | undefined;

  /**
   * The name of the strategy that the memory must belong to. Omit it to skip this check. If it doesn't match the stored memory, the call
   * fails with `ResourceNotFoundException`, as if the memory did not exist.
   *
   * @public
   */
  strategyName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateMemoryOutput {
  /**
   * The updated memory, in the same shape that `GetMemory` returns.
   *
   * @public
   */
  memory: Memory | undefined;
}

/**
 * @public
 */
export interface UpdateSpaceRequest {
  /**
   * The ID of the space to update.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The complete new list of memory strategies. The service removes strategies that aren't in the list from the space. Removing a strategy
   * stops extraction for it but doesn't delete its memories: they're kept, until they expire if the space sets `memoryExpiryDays`, and
   * they're available again if you later add a strategy with the same `type` and `name`. To delete them, use `DeleteMemory` before you
   * remove the strategy, or delete the space.
   *
   * To keep a strategy, include it with the same `type` and `name` that `GetSpace` returns. For a kept strategy, any `configuration` member
   * you omit keeps its current value. It doesn't return to the default, and you can't clear a member once it's set. Omit this field to
   * leave the strategies unchanged. The list must name at least one strategy. You can't remove every strategy from a space with
   * `UpdateSpace`.
   *
   * The serialized list can be at most 384 KiB.
   *
   * @public
   */
  memoryStrategies?: MemoryStrategy[] | undefined;

  /**
   * How many days the space keeps each event, from 1 to 365. Omit it to leave the current value unchanged. Events already stored keep the
   * expiry they were written with.
   *
   * @public
   */
  eventExpiryDays?: number | undefined;

  /**
   * How many days the space keeps each memory, from 0 to 3650. 0 means memories never expire. Omit it to leave the current value unchanged.
   * You can't clear the setting. To make memories written from then on never expire, send 0. `GetSpace` then returns 0.
   *
   * A change applies to memories written after it. Memories already stored keep the expiry they were written with. A memory the service
   * rewrites later, such as a summary it keeps up to date, takes the setting in force at that rewrite. A change moves the space to
   * `UPDATING`. Sending the value that the space has stored doesn't.
   *
   * @public
   */
  memoryExpiryDays?: number | undefined;

  /**
   * The model that extracts and consolidates memories for every strategy in the space: `anthropic.claude-opus-5-5` or
   * `anthropic.claude-haiku-5-5`. Omit it to leave the current value unchanged. Once set, it can't be cleared back to the service default.
   *
   * @public
   */
  extractionModelId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateSpaceResponse {
  /**
   * The ID of the space.
   *
   * @public
   */
  spaceId: string | undefined;

  /**
   * The status of the space: `UPDATING` when the change has to be applied to the space's strategies, retention, or extraction model.
   * Otherwise, the space's current status.
   *
   * @public
   */
  status: SpaceStatus | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The Amazon Resource Name (ARN) of the space.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags to add to the space.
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
   * The Amazon Resource Name (ARN) of the space.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The keys of the tags to remove from the space.
   *
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}
