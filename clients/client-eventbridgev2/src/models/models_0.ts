// smithy-typescript generated code
import type {
  BusState,
  ConnectivityState,
  DeduplicationType,
  EventSourceState,
  EventSourceType,
  FilterLanguage,
  FilterScope,
  IncludePayload,
  InvocationType,
  LogLevel,
  MskAcks,
  MskCompression,
  MskConnectivity,
  OrderingType,
  PointType,
  ResumePosition,
  RetryStrategy,
  StartingPosition,
  SubscriberState,
  SuccessCode,
  TransformerType,
  WebhookDeduplicationType,
  WebhookHmacAlgorithm,
  WebhookHmacEncoding,
  WebhookSecretEncoding,
  WebhookSignedMessageComposition,
} from "./enums";

/**
 * Encryption configuration for an event bus.
 *
 * @public
 */
export interface EncryptionConfiguration {
  /**
   * Identifier of the AWS KMS customer managed key used to encrypt events: a key ID, key ARN, alias name, or alias ARN. When absent, events
   * are encrypted with an AWS owned key.
   *
   * @public
   */
  KmsKeyIdentifier?: string | undefined;
}

/**
 * Event storage configuration for an event bus.
 *
 * @public
 */
export interface StorageConfiguration {
  /**
   * Number of days events are retained on the event bus.
   *
   * @public
   */
  RetentionPeriodInDays?: number | undefined;
}

/**
 * @public
 */
export interface CreateEventBusRequest {
  /**
   * Name of an event bus. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'. The
   * grammar matches the name segment of EventBusArn (event-busv2/&lt;name&gt;/&lt;id&gt;), so every valid name can be represented in the
   * bus's ARN. The same type is used everywhere a bus name appears.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Encryption configuration for an event bus.
   *
   * @public
   */
  EncryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Event storage configuration for an event bus.
   *
   * @public
   */
  StorageConfiguration?: StorageConfiguration | undefined;

  /**
   * Tags attached to a resource, as key-value pairs.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Unique, case-sensitive identifier that ensures the idempotency of the request. The SDK generates one automatically when the field is
   * omitted.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Event storage configuration of an event bus, as returned on reads.
 *
 * @public
 */
export interface StorageConfigurationOutput {
  /**
   * Number of days events are retained on the event bus.
   *
   * @public
   */
  RetentionPeriodInDays?: number | undefined;

  /**
   * The earliest point in time from which stored events are available. Events older than this have expired from retention.
   *
   * @public
   */
  RetentionWindowStartTime?: Date | undefined;
}

/**
 * @public
 */
export interface CreateEventBusResponse {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Name of an event bus. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'. The
   * grammar matches the name segment of EventBusArn (event-busv2/&lt;name&gt;/&lt;id&gt;), so every valid name can be represented in the
   * bus's ARN. The same type is used everywhere a bus name appears.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Encryption configuration for an event bus.
   *
   * @public
   */
  EncryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Event storage configuration of an event bus, as returned on reads.
   *
   * @public
   */
  StorageConfiguration?: StorageConfigurationOutput | undefined;

  /**
   * Lifecycle state of an event bus.
   *
   * - CREATING: Bus creation is in progress.
   * - CREATE_FAILED: Bus creation failed; see StateReason. The bus cannot be recovered or recreated in place: delete it with
   *   DeleteEventBus, then create a new bus.
   * - ACTIVE: Bus is fully operational and can accept events.
   * - UPDATING: Bus update is in progress.
   * - UPDATE_FAILED: Bus update failed; the bus remains operational with its previous configuration.
   * - DELETING: Bus deletion is actively in progress.
   * - DELETE_FAILED: Bus deletion failed; see StateReason. Retry DeleteEventBus after removing subscribers and event sources.
   *
   * @public
   */
  State?: BusState | undefined;

  /**
   * Human-readable explanation of why an event bus is in its current State. Omitted when the bus is in a normal operational state (ACTIVE).
   * It stands in for the error response an asynchronous failure cannot return, so it applies only to resources with an asynchronous
   * lifecycle: event buses. EventSources and subscribers are provisioned synchronously and report failures directly on the request.
   *
   * @public
   */
  StateReason?: string | undefined;

  /**
   * The time the event bus was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;
}

/**
 * On-failure configuration: where a failed delivery is sent. Shared by the subscriber and the EventSource.
 *
 * @public
 */
export interface OnFailureConfiguration {
  /**
   * The ARN of the destination that receives events that could not be delivered. An Amazon SQS queue is the supported destination.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * Configuration for forwarding a single AWS service's events from the account's default event bus.
 *
 * @public
 */
export interface AwsServiceEventsSourceConfiguration {
  /**
   * A single AWS service source identifier, e.g. "aws.s3". Wildcards and lists are rejected.
   *
   * @public
   */
  AwsService: string | undefined;

  /**
   * A filter pattern, as a JSON string, that defines which of the service's events are forwarded to the event bus. Do not include source,
   * account, or region as top-level fields. If no pattern is specified, all events from the service are forwarded.
   *
   * @public
   */
  Pattern?: string | undefined;

  /**
   * The destination for events that could not be forwarded.
   *
   * @public
   */
  OnFailureConfiguration?: OnFailureConfiguration | undefined;
}

/**
 * Configuration for forwarding a partner event source's events through a managed partner event bus.
 *
 * @public
 */
export interface PartnerEventsSourceConfiguration {
  /**
   * ARN of the partner event source to forward. It is a partner-owned resource, so the account segment is empty:
   * arn:aws:events:&lt;region&gt;::event-source/aws.partner/&lt;name&gt;.
   *
   * @public
   */
  PartnerEventSourceArn: string | undefined;

  /**
   * A filter pattern, as a JSON string, that defines which of the partner event source's events are forwarded to the event bus. If no
   * pattern is specified, all events from the partner event source are forwarded.
   *
   * @public
   */
  Pattern?: string | undefined;

  /**
   * Identifier of the AWS KMS customer managed key used to encrypt events: a key ID, key ARN, alias name, or alias ARN. When absent, events
   * are encrypted with an AWS owned key.
   *
   * @public
   */
  PartnerBusKmsKeyIdentifier?: string | undefined;

  /**
   * The destination for events that could not be forwarded, covering both the forwarding target and the managed partner event bus.
   *
   * @public
   */
  OnFailureConfiguration?: OnFailureConfiguration | undefined;
}

/**
 * The provider sends HTTP Basic authentication credentials: an Authorization header with the value "Basic " followed by the Base64
 * encoding of username:password. Supply both Username and Password, or omit both so that EventBridge generates the pair. Supplying only
 * one fails with InvalidInputException. EventBridge stores both only in AWS Secrets Manager and never returns them, including from
 * DescribeEventSource.
 *
 * @public
 */
export interface WebhookBasicHttpAuthConfiguration {
  /**
   * The username.
   *
   * @public
   */
  Username?: string | undefined;

  /**
   * The password.
   *
   * @public
   */
  Password?: string | undefined;
}

/**
 * The provider signs each request with a hash-based message authentication code (HMAC) of the secret. Amazon EventBridge accepts the
 * request if any signature in SignatureHttpHeader matches.
 *
 * @public
 */
export interface WebhookHmacAuthConfiguration {
  /**
   * The hash algorithm the provider uses to compute the signature.
   *
   * @public
   */
  Algorithm: WebhookHmacAlgorithm | undefined;

  /**
   * How the provider encodes the signature in the header.
   *
   * @public
   */
  Encoding: WebhookHmacEncoding | undefined;

  /**
   * The name of the header that carries the signature, for example X-Hub-Signature-256. When TimestampHttpHeader names the same header,
   * Delimiter, SignaturePrefix and TimestampPrefix are all required. Reserved names are rejected, as described on
   * StaticTokenAuthConfiguration's TokenHttpHeader.
   *
   * @public
   */
  SignatureHttpHeader: string | undefined;

  /**
   * The text that precedes the signature in the header value, for example sha256=. Required when TimestampHttpHeader is the same header as
   * SignatureHttpHeader.
   *
   * @public
   */
  SignaturePrefix?: string | undefined;

  /**
   * The separator between parts of the signature header value, for example a comma for a header value of t=1727816400,v1=&lt;signature&gt;,
   * or a space when the header carries several signatures. Required when TimestampHttpHeader is the same header as SignatureHttpHeader.
   *
   * @public
   */
  Delimiter?: string | undefined;

  /**
   * The name of the header that carries the request timestamp. Required when SignedMessageComposition is TIMESTAMP_DOT_BODY or
   * MESSAGE_ID_DOT_TIMESTAMP_DOT_BODY, or when TimestampToleranceInSeconds is set. Not allowed when SignedMessageComposition is BODY,
   * because BODY does not sign the timestamp. Reserved names are rejected, as described on StaticTokenAuthConfiguration's TokenHttpHeader.
   *
   * @public
   */
  TimestampHttpHeader?: string | undefined;

  /**
   * The text that precedes the timestamp in the header value, for example t=. Required when TimestampHttpHeader is the same header as
   * SignatureHttpHeader.
   *
   * @public
   */
  TimestampPrefix?: string | undefined;

  /**
   * The maximum difference, in seconds, allowed between the request timestamp and the time EventBridge receives the request. Requests
   * outside this window are rejected. The default is 300 seconds. Requires TimestampHttpHeader. Not allowed when SignedMessageComposition
   * is BODY, because BODY does not sign the timestamp.
   *
   * @public
   */
  TimestampToleranceInSeconds?: number | undefined;

  /**
   * The name of the header that carries the message ID. Required when SignedMessageComposition is MESSAGE_ID_DOT_TIMESTAMP_DOT_BODY.
   * Requests whose message ID contains a period (.) are rejected. Reserved names are rejected, as described on
   * StaticTokenAuthConfiguration's TokenHttpHeader.
   *
   * @public
   */
  MessageIdHttpHeader?: string | undefined;

  /**
   * How the provider assembles the message it signs from the request.
   *
   * - BODY - The request body alone. BODY provides no replay protection.
   * - TIMESTAMP_DOT_BODY - &lt;timestamp&gt;.&lt;body&gt;. Requires TimestampHttpHeader.
   * - MESSAGE_ID_DOT_TIMESTAMP_DOT_BODY - &lt;messageId&gt;.&lt;timestamp&gt;.&lt;body&gt;, as in the Standard Webhooks specification.
   *   Requires TimestampHttpHeader and MessageIdHttpHeader.
   *
   * @public
   */
  SignedMessageComposition: WebhookSignedMessageComposition | undefined;

  /**
   * The signing key shared with the provider. If you omit it, EventBridge generates one. EventBridge stores the key only in AWS Secrets
   * Manager and never returns it, including from DescribeEventSource. The key must be 16 to 512 bytes; with BASE64 SecretEncoding, this is
   * measured after decoding.
   *
   * @public
   */
  SecretValue?: string | undefined;

  /**
   * How the secret is encoded. RAW uses the secret's characters as the signing key. BASE64 decodes the secret first, as providers that
   * follow the Standard Webhooks specification require. The default is RAW.
   *
   * @public
   */
  SecretEncoding?: WebhookSecretEncoding | undefined;
}

/**
 * The provider sends the secret as the value of an HTTP header.
 *
 * @public
 */
export interface WebhookStaticTokenAuthConfiguration {
  /**
   * The name of the header that carries the secret, for example X-Webhook-Secret. Reserved names are rejected: the names EventBridge's edge
   * writes, such as Host and the X-Forwarded-* family, and the hop-by-hop and framing names an HTTP intermediary may rewrite, such as
   * Connection and Content-Length. Authorization is allowed.
   *
   * @public
   */
  TokenHttpHeader: string | undefined;

  /**
   * The token the provider sends in the header. If you omit it, EventBridge generates one. EventBridge stores the token only in AWS Secrets
   * Manager and never returns it, including from DescribeEventSource. EventBridge compares it against the entire header value, so a
   * provider that sends Authorization: Bearer &lt;token&gt; needs SecretValue to include the "Bearer " prefix.
   *
   * @public
   */
  SecretValue?: string | undefined;
}

/**
 * How the provider authenticates its webhook requests. Exactly one variant must be set.
 *
 * @public
 */
export type WebhookAuthConfiguration =
  | WebhookAuthConfiguration.BasicHttpAuthConfigurationMember
  | WebhookAuthConfiguration.HmacAuthConfigurationMember
  | WebhookAuthConfiguration.StaticTokenAuthConfigurationMember
  | WebhookAuthConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace WebhookAuthConfiguration {
  /**
   * The provider sends a static token in an HTTP header.
   *
   * @public
   */
  export interface StaticTokenAuthConfigurationMember {
    StaticTokenAuthConfiguration: WebhookStaticTokenAuthConfiguration;
    BasicHttpAuthConfiguration?: never;
    HmacAuthConfiguration?: never;
    $unknown?: never;
  }

  /**
   * The provider uses HTTP Basic authentication.
   *
   * @public
   */
  export interface BasicHttpAuthConfigurationMember {
    StaticTokenAuthConfiguration?: never;
    BasicHttpAuthConfiguration: WebhookBasicHttpAuthConfiguration;
    HmacAuthConfiguration?: never;
    $unknown?: never;
  }

  /**
   * The provider signs each request with an HMAC of the secret.
   *
   * @public
   */
  export interface HmacAuthConfigurationMember {
    StaticTokenAuthConfiguration?: never;
    BasicHttpAuthConfiguration?: never;
    HmacAuthConfiguration: WebhookHmacAuthConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    StaticTokenAuthConfiguration?: never;
    BasicHttpAuthConfiguration?: never;
    HmacAuthConfiguration?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    StaticTokenAuthConfiguration: (value: WebhookStaticTokenAuthConfiguration) => T;
    BasicHttpAuthConfiguration: (value: WebhookBasicHttpAuthConfiguration) => T;
    HmacAuthConfiguration: (value: WebhookHmacAuthConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Deduplication settings for a webhook EventSource's events.
 *
 * @public
 */
export interface WebhookDeduplicationConfiguration {
  /**
   * How duplicate events are detected.
   *
   * @public
   */
  DeduplicationType: WebhookDeduplicationType | undefined;
}

/**
 * Log configuration for a resource that delivers vended logs: a subscriber or a webhook EventSource.
 *
 * @public
 */
export interface LogConfiguration {
  /**
   * Minimum log level. Records below this level are not emitted. Defaults to OFF.
   *
   * @public
   */
  Level?: LogLevel | undefined;

  /**
   * Whether the customer event payload is embedded in log records. Defaults to ON_ERROR_ONLY.
   *
   * @public
   */
  IncludePayload?: IncludePayload | undefined;
}

/**
 * Configuration for receiving events from an external provider, such as a SaaS application, that sends them as HTTPS POST requests to a
 * webhook URL. The provider authenticates with an HTTP scheme instead of AWS credentials.
 *
 * @public
 */
export interface WebhookEventsSourceConfiguration {
  /**
   * How the provider authenticates its requests. Exactly one authentication type must be set, and it can't be changed after the EventSource
   * is created.
   *
   * @public
   */
  AuthConfiguration: WebhookAuthConfiguration | undefined;

  /**
   * Optional. The AWS KMS key that encrypts the EventSource's secret in AWS Secrets Manager. Omit it to encrypt the secret with the AWS
   * managed key aws/secretsmanager. A key you supply must be an enabled customer managed key in your account and Region. Changing it
   * re-encrypts the secret under the new key. The previous key can still decrypt the stored versions until the credential is next rotated.
   *
   * @public
   */
  KmsKeyIdentifier?: string | undefined;

  /**
   * IAM role the service assumes to put the webhook's events on the event bus. Must belong to the calling account.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * The HTTP request headers to add to each event's metadata, up to 20. Header names are case-insensitive and can't repeat. Each header is
   * added under its lowercase name. Omit the list to add no headers. Headers that carry credentials or that describe the network path, and
   * the header that carries the static token, can't be listed.
   *
   * @public
   */
  MetadataHttpHeaders?: string[] | undefined;

  /**
   * Optional. Deduplicates this EventSource's events on the event bus. Omit it to deduplicate nothing.
   *
   * @public
   */
  DeduplicationConfiguration?: WebhookDeduplicationConfiguration | undefined;

  /**
   * Optional. Controls the log records EventBridge delivers for this EventSource's webhook requests. Omit it to deliver no logs. Logs are
   * delivered to the destinations you configure with Amazon CloudWatch Logs vended log delivery.
   *
   * @public
   */
  LogConfiguration?: LogConfiguration | undefined;
}

/**
 * Discriminated EventSource configuration. Exactly one variant must be set.
 *
 * @public
 */
export type EventSourceConfiguration =
  | EventSourceConfiguration.AwsServiceEventsConfigurationMember
  | EventSourceConfiguration.PartnerEventsConfigurationMember
  | EventSourceConfiguration.WebhookEventsConfigurationMember
  | EventSourceConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace EventSourceConfiguration {
  /**
   * Configuration for forwarding a single AWS service's events from the account's default event bus.
   *
   * @public
   */
  export interface AwsServiceEventsConfigurationMember {
    AwsServiceEventsConfiguration: AwsServiceEventsSourceConfiguration;
    PartnerEventsConfiguration?: never;
    WebhookEventsConfiguration?: never;
    $unknown?: never;
  }

  /**
   * Configuration for forwarding a partner event source's events through a managed partner event bus.
   *
   * @public
   */
  export interface PartnerEventsConfigurationMember {
    AwsServiceEventsConfiguration?: never;
    PartnerEventsConfiguration: PartnerEventsSourceConfiguration;
    WebhookEventsConfiguration?: never;
    $unknown?: never;
  }

  /**
   * Configuration for receiving events that a third-party provider sends to an HTTPS webhook URL.
   *
   * @public
   */
  export interface WebhookEventsConfigurationMember {
    AwsServiceEventsConfiguration?: never;
    PartnerEventsConfiguration?: never;
    WebhookEventsConfiguration: WebhookEventsSourceConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    AwsServiceEventsConfiguration?: never;
    PartnerEventsConfiguration?: never;
    WebhookEventsConfiguration?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    AwsServiceEventsConfiguration: (value: AwsServiceEventsSourceConfiguration) => T;
    PartnerEventsConfiguration: (value: PartnerEventsSourceConfiguration) => T;
    WebhookEventsConfiguration: (value: WebhookEventsSourceConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateEventSourceRequest {
  /**
   * EventSource name. First character alphanumeric; the rest may add '.', '-', '_'. Names may not begin with the reserved "aws." prefix.
   * The grammar matches the ARN local-name segment in EventSourceArn (event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;), mirroring
   * EventBusName, so a name the ARN cannot represent cannot be created.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn: string | undefined;

  /**
   * Discriminated EventSource configuration. Exactly one variant must be set.
   *
   * @public
   */
  Configuration: EventSourceConfiguration | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Tags attached to a resource, as key-value pairs.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Unique, case-sensitive identifier that ensures the idempotency of the request. The SDK generates one automatically when the field is
   * omitted.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Values EventBridge generated for a webhook EventSource.
 *
 * @public
 */
export interface WebhookDetails {
  /**
   * The HTTPS URL to configure in the provider. The URL doesn't change for the life of the EventSource.
   *
   * @public
   */
  WebhookUrl?: string | undefined;

  /**
   * The ARN of the AWS Secrets Manager secret, in your account, that holds the secret.
   *
   * @public
   */
  SecretArn?: string | undefined;
}

/**
 * Values EventBridge generated for an EventSource that depend on its type. Only the member for the EventSource's type is set. Returned in
 * responses only. You never supply these values.
 *
 * @public
 */
export interface EventSourceDetails {
  /**
   * Values generated for a webhook EventSource.
   *
   * @public
   */
  WebhookDetails?: WebhookDetails | undefined;
}

/**
 * @public
 */
export interface CreateEventSourceResponse {
  /**
   * EventSource ARN: event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;. The type segment is set by the service (aws.service for AWS
   * service events, aws.partner for partner events, webhook for webhook events) and is not part of the resource's name. The id segment is a
   * 25-character identifier generated by the service.
   *
   * @public
   */
  EventSourceArn?: string | undefined;

  /**
   * EventSource name. First character alphanumeric; the rest may add '.', '-', '_'. Names may not begin with the reserved "aws." prefix.
   * The grammar matches the ARN local-name segment in EventSourceArn (event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;), mirroring
   * EventBusName, so a name the ARN cannot represent cannot be created.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Lifecycle state of an EventSource. Revocation is reported by the Revoked flag.
   *
   * @public
   */
  State?: EventSourceState | undefined;

  /**
   * Values EventBridge generated for this EventSource type, such as a webhook's URL and the ARN of its secret. Absent for EventSource types
   * that have no generated values.
   *
   * @public
   */
  EventSourceDetails?: EventSourceDetails | undefined;

  /**
   * The time the EventSource was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;
}

/**
 * Batching configuration for a subscriber.
 *
 * @public
 */
export interface BatchConfiguration {
  /**
   * The maximum number of events to include in a single batch delivered to the target. The service delivers up to this many events per
   * batch; fewer may be delivered when the batch window elapses or the target's per-batch limit is smaller. This is a maximum, not a
   * guaranteed count. Valid range is 1-500 (default: 10, or the target API's per-batch maximum). The resolved value applied by the service
   * is returned on read.
   *
   * @public
   */
  MaxBatchSize?: number | undefined;

  /**
   * The maximum time in seconds to wait for a batch to fill before delivering it to the target. This is a maximum; a batch may be delivered
   * sooner if it reaches MaxBatchSize or another delivery condition is met. Valid range is 0-300 (default: 0, meaning no wait). The
   * resolved value applied by the service is always returned on read.
   *
   * @public
   */
  MaxBatchWindowInSeconds?: number | undefined;
}

/**
 * A single filter entry within a FilterConfiguration.
 *
 * @public
 */
export interface Filter {
  /**
   * An event pattern, as a JSON string, that selects which events match.
   *
   * @public
   */
  Pattern: string | undefined;

  /**
   * Scope of a filter pattern within a FilterConfiguration.
   *
   * @public
   */
  Scope: FilterScope | undefined;
}

/**
 * Configuration for filtering events delivered to a subscriber. On CreateSubscriber, Filters is required and must contain at least one
 * Filter with a non-empty Pattern. On UpdateSubscriber, an empty `FilterConfiguration:\{\}` clears the existing filter. Any non-empty
 * shape (including `\{Language:X\}` without Filters) must contain a valid Filters list — same contract as CreateSubscriber. A non-empty
 * Filters list overwrites; an omitted FilterConfiguration preserves existing state. All Filters are implicitly ANDed — an event must
 * match every Filter to be delivered.
 *
 * @public
 */
export interface FilterConfiguration {
  /**
   * Defaults to EVENT_BRIDGE_PATTERN when not specified.
   *
   * @public
   */
  Language?: FilterLanguage | undefined;

  /**
   * List of filters. An event must match every filter to be delivered.
   *
   * @public
   */
  Filters?: Filter[] | undefined;
}

/**
 * Deduplication settings for a publish request.
 *
 * @public
 */
export interface DeduplicationConfiguration {
  /**
   * How duplicate events are detected: by a hash of the event content (CONTENT_BASED). To deduplicate by a caller-supplied token instead,
   * omit DeduplicationConfiguration and set DeduplicationId on each entry.
   *
   * @public
   */
  DeduplicationType: DeduplicationType | undefined;
}

/**
 * Customer-controllable system metadata attached to events forwarded to the downstream event bus.
 *
 * @public
 */
export interface EventBusV2SystemMetadata {
  /**
   * Event group ID for FIFO ordering on the downstream bus. Accepts a literal or a JSONata expression.
   *
   * @public
   */
  EventGroupId?: string | undefined;

  /**
   * Deduplication ID for FIFO deduplication on the downstream bus. Accepts a literal or a JSONata expression.
   *
   * @public
   */
  DeduplicationId?: string | undefined;
}

/**
 * Parameters for forwarding events to another EventBridge event bus.
 *
 * @public
 */
export interface EventBusV2Parameters {
  /**
   * Customer-defined metadata forwarded with each event.
   *
   * @public
   */
  Metadata?: Record<string, string> | undefined;

  /**
   * Customer-controllable system metadata attached to each forwarded event.
   *
   * @public
   */
  SystemMetadata?: EventBusV2SystemMetadata | undefined;

  /**
   * Deduplication settings applied to the forwarded events on the downstream bus.
   *
   * @public
   */
  DeduplicationConfiguration?: DeduplicationConfiguration | undefined;
}

/**
 * HTTP invocation parameters for subscribers (API Gateway / API Destination). Values are forwarded to the HTTP endpoint.
 *
 * @public
 */
export interface HttpParameters {
  /**
   * Values substituted, in order, for the path-parameter placeholders in an HTTP target's endpoint path.
   *
   * @public
   */
  PathParameterValues?: string[] | undefined;

  /**
   * Map of HTTP header names to values, sent with the request to an HTTP target.
   *
   * @public
   */
  HeaderParameters?: Record<string, string> | undefined;

  /**
   * Map of query-string parameter names to values, appended to the request to an HTTP target.
   *
   * @public
   */
  QueryStringParameters?: Record<string, string> | undefined;

  /**
   * Timeout in seconds for each invocation of the target (1-30). String-typed (not integer) so the value may be a JSONata expression.
   *
   * @public
   */
  InvocationTimeoutSeconds?: string | undefined;
}

/**
 * Kinesis Data Streams invocation parameters for subscribers. Values are forwarded to the Kinesis PutRecords API. All scalar values
 * accept a literal or a JSONata expression (e.g. "\{% $events.Data.partitionKey %\}").
 *
 * @public
 */
export interface KinesisParameters {
  /**
   * Required by PutRecords even when an explicit hash key is supplied. Accepts JSONata expression.
   *
   * @public
   */
  PartitionKey?: string | undefined;

  /**
   * Explicit hash key forwarded to PutRecords unchanged. Accepts JSONata expression.
   *
   * @public
   */
  ExplicitHashKey?: string | undefined;
}

/**
 * Lambda invocation parameters for subscribers. Values are forwarded to the Lambda Invoke API. Every string member accepts a literal or a
 * JSONata expression (e.g. "\{% $events.Data.qualifier %\}").
 *
 * @public
 */
export interface LambdaParameters {
  /**
   * Lambda invocation type. EVENT invokes the function asynchronously; REQUEST_RESPONSE waits for its result.
   *
   * @public
   */
  InvocationType?: InvocationType | undefined;

  /**
   * Lambda qualifier: $LATEST, $LATEST.PUBLISHED, a numeric version, or an alias. Accepts a JSONata expression.
   *
   * @public
   */
  Qualifier?: string | undefined;

  /**
   * Durable execution name. Accepts a JSONata expression.
   *
   * @public
   */
  DurableExecutionName?: string | undefined;

  /**
   * Tenant identifier. Accepts a JSONata expression.
   *
   * @public
   */
  TenantId?: string | undefined;

  /**
   * Timeout in seconds for each invocation of the target. String-typed so the value may be a JSONata expression.
   *
   * @public
   */
  InvocationTimeoutSeconds?: string | undefined;
}

/**
 * A single Kafka record header. Both Key and Value accept a literal or a JSONata expression (e.g. "\{% $events.metadata.source %\}")
 * resolved once per delivered event.
 *
 * @public
 */
export interface MskHeader {
  /**
   * The header key. Accepts a literal or a JSONata expression.
   *
   * @public
   */
  Key: string | undefined;

  /**
   * The header value. Accepts a literal or a JSONata expression.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * MSK (Apache Kafka) invocation parameters for subscribers targeting an Amazon MSK cluster.
 *
 * @public
 */
export interface MskParameters {
  /**
   * Name of the Kafka topic events are produced to. Accepts a literal or a JSONata expression resolved once per delivered event.
   *
   * @public
   */
  TopicName: string | undefined;

  /**
   * Producer compression codec applied to the record batch. Defaults to NONE.
   *
   * @public
   */
  Compression?: MskCompression | undefined;

  /**
   * Producer acknowledgement mode. Defaults to ALL.
   *
   * @public
   */
  Acks?: MskAcks | undefined;

  /**
   * Kafka record key. Accepts a literal or a JSONata expression (e.g. "\{% $events.data.customerId %\}") resolved once per delivered event;
   * the resolved value selects the destination partition. If you omit it, the producer selects the partition; on an ordered (FIFO)
   * subscriber, EventBridge instead uses the event group ID as the record key to preserve ordering.
   *
   * @public
   */
  PartitionKey?: string | undefined;

  /**
   * Kafka record headers attached to each produced record.
   *
   * @public
   */
  Headers?: MskHeader[] | undefined;

  /**
   * Producer client.id passed to the Kafka broker. Identifies the producer in broker-side logs, metrics, and quota enforcement. A literal,
   * not a JSONata expression: it is a connection-level setting resolved once when the producer is created, not per event. If you do not set
   * it, EventBridge uses the subscriber ARN.
   *
   * @public
   */
  ClientId?: string | undefined;

  /**
   * How the service connects to the cluster. A cluster can have public access and multi-VPC private connectivity turned on at the same
   * time, so the subscriber names the one to use. That path must be turned on, with IAM access control, on the cluster.
   *
   * @public
   */
  Connectivity: MskConnectivity | undefined;
}

/**
 * A custom SNS message attribute (data type plus string or binary value).
 *
 * @public
 */
export interface SnsMessageAttributeValue {
  /**
   * Attribute data type. Requiredness and the accepted vocabulary belong to SNS, which rejects an attribute without a data type on
   * delivery.
   *
   * @public
   */
  DataType?: string | undefined;

  /**
   * String attribute value. A JSONata expression resolves once per delivered event.
   *
   * @public
   */
  StringValue?: string | undefined;

  /**
   * Base64-encoded literal binary attribute value.
   *
   * @public
   */
  BinaryValue?: string | undefined;
}

/**
 * SNS invocation parameters for subscribers. Values are forwarded to the SNS PublishBatch API. All scalar values accept a literal or a
 * JSONata expression (e.g. "\{% $events.Data.groupId %\}").
 *
 * @public
 */
export interface SnsParameters {
  /**
   * Message group ID for FIFO topics. Accepts JSONata expression.
   *
   * @public
   */
  MessageGroupId?: string | undefined;

  /**
   * Message deduplication ID for FIFO topics. Accepts JSONata expression.
   *
   * @public
   */
  MessageDeduplicationId?: string | undefined;

  /**
   * Subject line for email protocol subscriptions. Accepts JSONata expression.
   *
   * @public
   */
  Subject?: string | undefined;

  /**
   * Per-protocol message formatting mode, forwarded to SNS Publish unchanged. Accepts JSONata expression.
   *
   * @public
   */
  MessageStructure?: string | undefined;

  /**
   * Custom message attributes for SNS filtering.
   *
   * @public
   */
  MessageAttributes?: Record<string, SnsMessageAttributeValue> | undefined;
}

/**
 * A custom SQS message attribute (data type plus string or binary value).
 *
 * @public
 */
export interface SqsMessageAttributeValue {
  /**
   * Attribute data type. Requiredness, the accepted vocabulary, and any custom label belong to SQS, which rejects an attribute without a
   * data type on delivery.
   *
   * @public
   */
  DataType?: string | undefined;

  /**
   * String attribute value. A JSONata expression resolves once per delivered event.
   *
   * @public
   */
  StringValue?: string | undefined;

  /**
   * Base64-encoded literal binary attribute value.
   *
   * @public
   */
  BinaryValue?: string | undefined;
}

/**
 * SQS invocation parameters for subscribers. Values are forwarded to the SQS SendMessageBatch API. All scalar values accept a literal or
 * a JSONata expression (e.g. "\{% $events.Data.groupId %\}").
 *
 * @public
 */
export interface SqsParameters {
  /**
   * Message group ID for FIFO queues. Accepts JSONata expression.
   *
   * @public
   */
  MessageGroupId?: string | undefined;

  /**
   * Message deduplication ID for FIFO queues. Accepts JSONata expression.
   *
   * @public
   */
  MessageDeduplicationId?: string | undefined;

  /**
   * Delay in seconds before the message becomes visible, standard queues only. Accepts JSONata expression.
   *
   * @public
   */
  DelaySeconds?: string | undefined;

  /**
   * Custom message attributes (name/type/value).
   *
   * @public
   */
  MessageAttributes?: Record<string, SqsMessageAttributeValue> | undefined;

  /**
   * System message attributes (e.g., AWSTraceHeader).
   *
   * @public
   */
  MessageSystemAttributes?: Record<string, SqsMessageAttributeValue> | undefined;
}

/**
 * Step Functions invocation parameters for subscribers. Values are forwarded to the Step Functions StartExecution or StartSyncExecution
 * API. Every string member accepts a literal or a JSONata expression (e.g. "\{% $events.Data.executionName %\}").
 *
 * @public
 */
export interface StepFunctionsParameters {
  /**
   * Selects StartExecution (EVENT) or StartSyncExecution (REQUEST_RESPONSE) at delivery.
   *
   * @public
   */
  InvocationType?: InvocationType | undefined;

  /**
   * Name for the execution. Must be unique per account/region/state machine. Accepts JSONata expression.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * X-Ray trace header for distributed tracing. Accepts JSONata expression.
   *
   * @public
   */
  TraceHeader?: string | undefined;

  /**
   * Timeout in seconds for each invocation of the target (1-30). String-typed (not integer) so the value may be a JSONata expression.
   *
   * @public
   */
  InvocationTimeoutSeconds?: string | undefined;
}

/**
 * Parameters for USI (Universal Service Integration) targets. Used when TargetArn is in the format
 * arn:aws:events:::aws-sdk:\{service\}:\{apiAction\}
 *
 * @public
 */
export interface UniversalTargetParameters {
  /**
   * JSON string or JSONata expression that produces the API request. Supports \{% ... %\} JSONata expressions for dynamic values from the
   * event.
   *
   * @public
   */
  Input: string | undefined;

  /**
   * Timeout in seconds for each invocation of the target (1-30, default 30). Must be a literal integer; JSONata expressions are not
   * supported for this field. String-typed to match the other targets' timeout fields. Defaults to 30s when unset.
   *
   * @public
   */
  InvocationTimeoutSeconds?: string | undefined;
}

/**
 * Configuration for how the subscriber invokes its target.
 *
 * @public
 */
export interface InvokeConfiguration {
  /**
   * IAM role the service assumes to invoke the target. Must belong to the calling account.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * Lambda invocation parameters for subscribers. Values are forwarded to the Lambda Invoke API. Every string member accepts a literal or a
   * JSONata expression (e.g. "\{% $events.Data.qualifier %\}").
   *
   * @public
   */
  LambdaParameters?: LambdaParameters | undefined;

  /**
   * SQS invocation parameters for subscribers. Values are forwarded to the SQS SendMessageBatch API. All scalar values accept a literal or
   * a JSONata expression (e.g. "\{% $events.Data.groupId %\}").
   *
   * @public
   */
  SqsParameters?: SqsParameters | undefined;

  /**
   * SNS invocation parameters for subscribers. Values are forwarded to the SNS PublishBatch API. All scalar values accept a literal or a
   * JSONata expression (e.g. "\{% $events.Data.groupId %\}").
   *
   * @public
   */
  SnsParameters?: SnsParameters | undefined;

  /**
   * Kinesis Data Streams invocation parameters for subscribers. Values are forwarded to the Kinesis PutRecords API. All scalar values
   * accept a literal or a JSONata expression (e.g. "\{% $events.Data.partitionKey %\}").
   *
   * @public
   */
  KinesisParameters?: KinesisParameters | undefined;

  /**
   * Step Functions invocation parameters for subscribers. Values are forwarded to the Step Functions StartExecution or StartSyncExecution
   * API. Every string member accepts a literal or a JSONata expression (e.g. "\{% $events.Data.executionName %\}").
   *
   * @public
   */
  StepFunctionsParameters?: StepFunctionsParameters | undefined;

  /**
   * HTTP invocation parameters for subscribers (API Gateway / API Destination). Values are forwarded to the HTTP endpoint.
   *
   * @public
   */
  HttpParameters?: HttpParameters | undefined;

  /**
   * Parameters for USI (Universal Service Integration) targets. Used when TargetArn is in the format
   * arn:aws:events:::aws-sdk:\{service\}:\{apiAction\}
   *
   * @public
   */
  UniversalTargetParameters?: UniversalTargetParameters | undefined;

  /**
   * Parameters for forwarding events to another EventBridge event bus.
   *
   * @public
   */
  EventBusV2Parameters?: EventBusV2Parameters | undefined;

  /**
   * MSK (Apache Kafka) invocation parameters for subscribers targeting an Amazon MSK cluster.
   *
   * @public
   */
  MskParameters?: MskParameters | undefined;

  /**
   * ARN of the target a subscriber invokes. The resource grammar is service-neutral because target services use different separators and
   * the USI form omits region and account.
   *
   * @public
   */
  TargetArn: string | undefined;
}

/**
 * Point-in-time configuration for a subscriber. Only applicable when StartingPosition is POINT_IN_TIME.
 *
 * @public
 */
export interface PointInTimeConfiguration {
  /**
   * Whether to start from the horizon or a specific timestamp.
   *
   * @public
   */
  PointType: PointType | undefined;

  /**
   * Timestamp to start from. Required when PointType is TIMESTAMP.
   *
   * @public
   */
  StartingPoint?: Date | undefined;

  /**
   * Timestamp to stop at. Optional.
   *
   * @public
   */
  EndPoint?: Date | undefined;
}

/**
 * Retry policy for a subscriber.
 *
 * @public
 */
export interface RetryPolicy {
  /**
   * Maximum number of retry attempts (0-185, default: 5).
   *
   * @public
   */
  MaxRetryAttempts?: number | undefined;

  /**
   * Maximum age of an event in seconds before it is discarded (60-86400, default: 300).
   *
   * @public
   */
  MaxEventAgeInSeconds?: number | undefined;

  /**
   * Strategy for determining which exceptions are retried. Default: ALL.
   *
   * @public
   */
  RetryStrategy?: RetryStrategy | undefined;
}

/**
 * JSONata transform settings for a subscriber.
 *
 * @public
 */
export interface JsonataConfiguration {
  /**
   * JSONata expression to transform the event. Must be wrapped in \{% %\} delimiters.
   *
   * @public
   */
  Expression: string | undefined;
}

/**
 * Transformer configuration for a subscriber.
 *
 * @public
 */
export interface Transformer {
  /**
   * Transform type.
   *
   * @public
   */
  Type?: TransformerType | undefined;

  /**
   * JSONata expression configuration. Required when Type is JSONATA.
   *
   * @public
   */
  JsonataConfiguration?: JsonataConfiguration | undefined;
}

/**
 * @public
 */
export interface CreateSubscriberRequest {
  /**
   * Name of a subscriber. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn: string | undefined;

  /**
   * Configuration for how the subscriber invokes its target.
   *
   * @public
   */
  InvokeConfiguration: InvokeConfiguration | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Configuration for filtering events delivered to a subscriber. On CreateSubscriber, Filters is required and must contain at least one
   * Filter with a non-empty Pattern. On UpdateSubscriber, an empty `FilterConfiguration:\{\}` clears the existing filter. Any non-empty
   * shape (including `\{Language:X\}` without Filters) must contain a valid Filters list — same contract as CreateSubscriber. A non-empty
   * Filters list overwrites; an omitted FilterConfiguration preserves existing state. All Filters are implicitly ANDed — an event must
   * match every Filter to be delivered.
   *
   * @public
   */
  FilterConfiguration?: FilterConfiguration | undefined;

  /**
   * Delivery ordering mode of a subscriber: FIFO delivers events in order within an event group; UNORDERED delivers without an ordering
   * guarantee.
   *
   * @public
   */
  Type?: OrderingType | undefined;

  /**
   * Starting position for a subscriber.
   *
   * @public
   */
  StartingPosition?: StartingPosition | undefined;

  /**
   * Point-in-time configuration for a subscriber. Only applicable when StartingPosition is POINT_IN_TIME.
   *
   * @public
   */
  PointInTimeConfiguration?: PointInTimeConfiguration | undefined;

  /**
   * Batching configuration for a subscriber.
   *
   * @public
   */
  BatchConfiguration?: BatchConfiguration | undefined;

  /**
   * Transformer configuration for a subscriber.
   *
   * @public
   */
  Transformer?: Transformer | undefined;

  /**
   * Retry policy for a subscriber.
   *
   * @public
   */
  RetryPolicy?: RetryPolicy | undefined;

  /**
   * On-failure configuration: where a failed delivery is sent. Shared by the subscriber and the EventSource.
   *
   * @public
   */
  OnFailureConfiguration?: OnFailureConfiguration | undefined;

  /**
   * Log configuration for a subscriber.
   *
   * @public
   */
  LogConfiguration?: LogConfiguration | undefined;

  /**
   * Customer-controlled run state of a subscriber, set on create or update. Distinct from the bus lifecycle vocabulary, where ACTIVE means
   * "provisioned and healthy". Delivery requires State RUNNING on a subscriber that is not revoked.
   *
   * @public
   */
  State?: SubscriberState | undefined;

  /**
   * Tags attached to a resource, as key-value pairs.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * Unique, case-sensitive identifier that ensures the idempotency of the request. The SDK generates one automatically when the field is
   * omitted.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * Values EventBridge manages for a subscriber that targets an Amazon MSK cluster.
 *
 * @public
 */
export interface MskDetails {
  /**
   * Provisioning state of the connectivity EventBridge sets up to the cluster. Distinct from the subscriber's State, which the customer
   * controls.
   *
   * @public
   */
  ConnectivityState?: ConnectivityState | undefined;

  /**
   * Why provisioning failed. Present only when ConnectivityState is PROVISION_FAILED.
   *
   * @public
   */
  StateReason?: string | undefined;

  /**
   * ARN of the VPC connection EventBridge uses to reach the cluster. Present only for PRIVATE connectivity, once the connection exists. It
   * is the connection the cluster owner sees through the MSK ListClientVpcConnections API.
   *
   * @public
   */
  VpcConnectionArn?: string | undefined;
}

/**
 * Values EventBridge manages for a subscriber that depend on its target type. Only the member for the subscriber's target type is set.
 * Returned in responses only; the customer never supplies these values.
 *
 * @public
 */
export interface SubscriberDetails {
  /**
   * Values EventBridge manages for a subscriber that targets an Amazon MSK cluster.
   *
   * @public
   */
  MskDetails?: MskDetails | undefined;
}

/**
 * @public
 */
export interface CreateSubscriberResponse {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a subscriber.
   *
   * @public
   */
  SubscriberArn?: string | undefined;

  /**
   * Name of a subscriber. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Delivery ordering mode of a subscriber: FIFO delivers events in order within an event group; UNORDERED delivers without an ordering
   * guarantee.
   *
   * @public
   */
  Type?: OrderingType | undefined;

  /**
   * Starting position for a subscriber.
   *
   * @public
   */
  StartingPosition?: StartingPosition | undefined;

  /**
   * Point-in-time configuration for a subscriber. Only applicable when StartingPosition is POINT_IN_TIME.
   *
   * @public
   */
  PointInTimeConfiguration?: PointInTimeConfiguration | undefined;

  /**
   * Customer-controlled run state of a subscriber, set on create or update. Distinct from the bus lifecycle vocabulary, where ACTIVE means
   * "provisioned and healthy". Delivery requires State RUNNING on a subscriber that is not revoked.
   *
   * @public
   */
  State?: SubscriberState | undefined;

  /**
   * The time the subscriber was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * Values EventBridge manages for a subscriber that depend on its target type. Only the member for the subscriber's target type is set.
   * Returned in responses only; the customer never supplies these values.
   *
   * @public
   */
  SubscriberDetails?: SubscriberDetails | undefined;
}

/**
 * @public
 */
export interface DeleteEventBusRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteEventBusResponse {}

/**
 * @public
 */
export interface DeleteEventSourceRequest {
  /**
   * EventSource ARN: event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;. The type segment is set by the service (aws.service for AWS
   * service events, aws.partner for partner events, webhook for webhook events) and is not part of the resource's name. The id segment is a
   * 25-character identifier generated by the service.
   *
   * @public
   */
  EventSourceArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteEventSourceResponse {}

/**
 * @public
 */
export interface DeleteResourcePolicyRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * Which named policy to delete. Defaults to "default" when omitted (a delete AWS Resource Access Manager makes on the owner's behalf
   * resolves to "AWS_RAM" instead). The two writers are exclusive in both directions — only Resource Access Manager can delete "AWS_RAM",
   * and only the bus owner can delete "default" — so naming the other party's policy fails with AccessDeniedException. A well-formed name
   * that is neither of the two fails with InvalidInputException.
   *
   * @public
   */
  PolicyName?: string | undefined;

  /**
   * The delete succeeds only if the named policy's current revision ID matches this value; if it differs or the policy does not exist, the
   * operation fails with ConflictException. The "NO_POLICY" sentinel is not valid here. When omitted, deleting an absent policy is an
   * idempotent success. Supplying this value makes the delete non-idempotent: once it succeeds the expected revision no longer exists, so
   * retrying an unanswered request fails with ConflictException even though the policy was deleted. To establish the outcome, read the
   * policy back: ResourceNotFoundException means the delete took effect.
   *
   * @public
   */
  ExpectedRevisionId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteResourcePolicyResponse {
  /**
   * Revision ID of the policy that was deleted. Absent when no policy was deleted.
   *
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteSubscriberRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a subscriber.
   *
   * @public
   */
  SubscriberArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteSubscriberResponse {}

/**
 * @public
 */
export interface DescribeEventBusRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn: string | undefined;
}

/**
 * @public
 */
export interface DescribeEventBusResponse {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Name of an event bus. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'. The
   * grammar matches the name segment of EventBusArn (event-busv2/&lt;name&gt;/&lt;id&gt;), so every valid name can be represented in the
   * bus's ARN. The same type is used everywhere a bus name appears.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Encryption configuration for an event bus.
   *
   * @public
   */
  EncryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Event storage configuration of an event bus, as returned on reads.
   *
   * @public
   */
  StorageConfiguration?: StorageConfigurationOutput | undefined;

  /**
   * The time the event bus was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The time the event bus was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Lifecycle state of an event bus.
   *
   * - CREATING: Bus creation is in progress.
   * - CREATE_FAILED: Bus creation failed; see StateReason. The bus cannot be recovered or recreated in place: delete it with
   *   DeleteEventBus, then create a new bus.
   * - ACTIVE: Bus is fully operational and can accept events.
   * - UPDATING: Bus update is in progress.
   * - UPDATE_FAILED: Bus update failed; the bus remains operational with its previous configuration.
   * - DELETING: Bus deletion is actively in progress.
   * - DELETE_FAILED: Bus deletion failed; see StateReason. Retry DeleteEventBus after removing subscribers and event sources.
   *
   * @public
   */
  State?: BusState | undefined;

  /**
   * Human-readable explanation of why an event bus is in its current State. Omitted when the bus is in a normal operational state (ACTIVE).
   * It stands in for the error response an asynchronous failure cannot return, so it applies only to resources with an asynchronous
   * lifecycle: event buses. EventSources and subscribers are provisioned synchronously and report failures directly on the request.
   *
   * @public
   */
  StateReason?: string | undefined;
}

/**
 * @public
 */
export interface DescribeEventSourceRequest {
  /**
   * EventSource ARN: event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;. The type segment is set by the service (aws.service for AWS
   * service events, aws.partner for partner events, webhook for webhook events) and is not part of the resource's name. The id segment is a
   * 25-character identifier generated by the service.
   *
   * @public
   */
  EventSourceArn: string | undefined;
}

/**
 * @public
 */
export interface DescribeEventSourceResponse {
  /**
   * EventSource ARN: event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;. The type segment is set by the service (aws.service for AWS
   * service events, aws.partner for partner events, webhook for webhook events) and is not part of the resource's name. The id segment is a
   * 25-character identifier generated by the service.
   *
   * @public
   */
  EventSourceArn?: string | undefined;

  /**
   * EventSource name. First character alphanumeric; the rest may add '.', '-', '_'. Names may not begin with the reserved "aws." prefix.
   * The grammar matches the ARN local-name segment in EventSourceArn (event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;), mirroring
   * EventBusName, so a name the ARN cannot represent cannot be created.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Discriminated EventSource configuration. Exactly one variant must be set.
   *
   * @public
   */
  Configuration?: EventSourceConfiguration | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Lifecycle state of an EventSource. Revocation is reported by the Revoked flag.
   *
   * @public
   */
  State?: EventSourceState | undefined;

  /**
   * True when the bus owner has withdrawn this EventSource. Present only when true, so an absent member means the EventSource is not
   * revoked. Revocation is terminal: it never returns to false. Mutating operations on a revoked EventSource fail with
   * InvalidStateException, except DeleteEventSource, which stays available so a revoked EventSource can still be cleaned up.
   *
   * @public
   */
  Revoked?: boolean | undefined;

  /**
   * Values EventBridge generated for this EventSource type, such as a webhook's URL and the ARN of its secret. Absent for EventSource types
   * that have no generated values.
   *
   * @public
   */
  EventSourceDetails?: EventSourceDetails | undefined;

  /**
   * The time the EventSource was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The time the EventSource was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeSubscriberRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a subscriber.
   *
   * @public
   */
  SubscriberArn: string | undefined;
}

/**
 * @public
 */
export interface DescribeSubscriberResponse {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a subscriber.
   *
   * @public
   */
  SubscriberArn?: string | undefined;

  /**
   * Name of a subscriber. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Configuration for how the subscriber invokes its target.
   *
   * @public
   */
  InvokeConfiguration?: InvokeConfiguration | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Configuration for filtering events delivered to a subscriber. On CreateSubscriber, Filters is required and must contain at least one
   * Filter with a non-empty Pattern. On UpdateSubscriber, an empty `FilterConfiguration:\{\}` clears the existing filter. Any non-empty
   * shape (including `\{Language:X\}` without Filters) must contain a valid Filters list — same contract as CreateSubscriber. A non-empty
   * Filters list overwrites; an omitted FilterConfiguration preserves existing state. All Filters are implicitly ANDed — an event must
   * match every Filter to be delivered.
   *
   * @public
   */
  FilterConfiguration?: FilterConfiguration | undefined;

  /**
   * Delivery ordering mode of a subscriber: FIFO delivers events in order within an event group; UNORDERED delivers without an ordering
   * guarantee.
   *
   * @public
   */
  Type?: OrderingType | undefined;

  /**
   * Starting position for a subscriber.
   *
   * @public
   */
  StartingPosition?: StartingPosition | undefined;

  /**
   * Point-in-time configuration for a subscriber. Only applicable when StartingPosition is POINT_IN_TIME.
   *
   * @public
   */
  PointInTimeConfiguration?: PointInTimeConfiguration | undefined;

  /**
   * Batching configuration for a subscriber.
   *
   * @public
   */
  BatchConfiguration?: BatchConfiguration | undefined;

  /**
   * Transformer configuration for a subscriber.
   *
   * @public
   */
  Transformer?: Transformer | undefined;

  /**
   * Retry policy for a subscriber.
   *
   * @public
   */
  RetryPolicy?: RetryPolicy | undefined;

  /**
   * On-failure configuration: where a failed delivery is sent. Shared by the subscriber and the EventSource.
   *
   * @public
   */
  OnFailureConfiguration?: OnFailureConfiguration | undefined;

  /**
   * Log configuration for a subscriber.
   *
   * @public
   */
  LogConfiguration?: LogConfiguration | undefined;

  /**
   * Customer-controlled run state of a subscriber, set on create or update. Distinct from the bus lifecycle vocabulary, where ACTIVE means
   * "provisioned and healthy". Delivery requires State RUNNING on a subscriber that is not revoked.
   *
   * @public
   */
  State?: SubscriberState | undefined;

  /**
   * True when the bus owner has revoked this subscriber. Present only when true, so an absent member means the subscriber is not revoked.
   * Revocation is terminal: it never returns to false. Mutating operations on a revoked subscriber fail with InvalidStateException, except
   * DeleteSubscriber, which stays available so a revoked subscriber can still be cleaned up.
   *
   * @public
   */
  Revoked?: boolean | undefined;

  /**
   * The time the subscriber was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The time the subscriber was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Values EventBridge manages for a subscriber that depend on its target type. Only the member for the subscriber's target type is set.
   * Returned in responses only; the customer never supplies these values.
   *
   * @public
   */
  SubscriberDetails?: SubscriberDetails | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * Which named policy to read. Defaults to "default" when omitted (a read AWS Resource Access Manager makes on the owner's behalf resolves
   * to "AWS_RAM" instead). Unlike writing, neither name is reserved on a read: the bus owner can read both. There is no fallback between
   * the two, so a bus shared only through Resource Access Manager fails with ResourceNotFoundException until "AWS_RAM" is named explicitly.
   * A well-formed name that is neither of the two fails with InvalidInputException.
   *
   * @public
   */
  PolicyName?: string | undefined;
}

/**
 * Returned only when the named policy exists. A missing event bus or a missing named policy fails with ResourceNotFoundException rather
 * than returning an empty or null policy document. Every member is therefore always present on a successful response.
 *
 * @public
 */
export interface GetResourcePolicyResponse {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * A resource policy document, as a JSON string. The maximum size is 389,120 bytes of UTF-8; the byte limit is enforced by the service.
   *
   * @public
   */
  PolicyDocument: string | undefined;

  /**
   * Name of a policy attached to a resource. Valid values: "default" (the customer-managed policy) and "AWS_RAM" (managed exclusively by
   * AWS Resource Access Manager). Any other value is rejected.
   *
   * @public
   */
  PolicyName: string | undefined;

  /**
   * Revision ID of a resource policy. A new revision ID is generated on every successful write.
   *
   * @public
   */
  RevisionId: string | undefined;
}

/**
 * @public
 */
export interface ListEventBusesRequest {
  /**
   * Name of an event bus. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'. The
   * grammar matches the name segment of EventBusArn (event-busv2/&lt;name&gt;/&lt;id&gt;), so every valid name can be represented in the
   * bus's ARN. The same type is used everywhere a bus name appears.
   *
   * @public
   */
  NamePrefix?: string | undefined;

  /**
   * AWS Account Id.
   *
   * @public
   */
  EventBusAccountId?: string | undefined;

  /**
   * Opaque pagination token returned by a List operation. Pass it back in the next request to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Maximum number of results to return in one page of a List operation.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Summary of an event bus, as returned by ListEventBuses.
 *
 * @public
 */
export interface EventBusSummary {
  /**
   * Name of an event bus. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'. The
   * grammar matches the name segment of EventBusArn (event-busv2/&lt;name&gt;/&lt;id&gt;), so every valid name can be represented in the
   * bus's ARN. The same type is used everywhere a bus name appears.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The time the event bus was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The time the event bus was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Lifecycle state of an event bus.
   *
   * - CREATING: Bus creation is in progress.
   * - CREATE_FAILED: Bus creation failed; see StateReason. The bus cannot be recovered or recreated in place: delete it with
   *   DeleteEventBus, then create a new bus.
   * - ACTIVE: Bus is fully operational and can accept events.
   * - UPDATING: Bus update is in progress.
   * - UPDATE_FAILED: Bus update failed; the bus remains operational with its previous configuration.
   * - DELETING: Bus deletion is actively in progress.
   * - DELETE_FAILED: Bus deletion failed; see StateReason. Retry DeleteEventBus after removing subscribers and event sources.
   *
   * @public
   */
  State?: BusState | undefined;

  /**
   * Human-readable explanation of why an event bus is in its current State. Omitted when the bus is in a normal operational state (ACTIVE).
   * It stands in for the error response an asynchronous failure cannot return, so it applies only to resources with an asynchronous
   * lifecycle: event buses. EventSources and subscribers are provisioned synchronously and report failures directly on the request.
   *
   * @public
   */
  StateReason?: string | undefined;

  /**
   * AWS Account Id.
   *
   * @public
   */
  EventBusAccountId?: string | undefined;
}

/**
 * @public
 */
export interface ListEventBusesResponse {
  /**
   * List of event bus summaries.
   *
   * @public
   */
  EventBuses?: EventBusSummary[] | undefined;

  /**
   * Opaque pagination token returned by a List operation. Pass it back in the next request to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEventSourcesRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * EventSource name. First character alphanumeric; the rest may add '.', '-', '_'. Names may not begin with the reserved "aws." prefix.
   * The grammar matches the ARN local-name segment in EventSourceArn (event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;), mirroring
   * EventBusName, so a name the ARN cannot represent cannot be created.
   *
   * @public
   */
  NamePrefix?: string | undefined;

  /**
   * Opaque pagination token returned by a List operation. Pass it back in the next request to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Maximum number of results to return in one page of a List operation.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Summary of an EventSource, as returned by ListEventSources.
 *
 * @public
 */
export interface EventSourceSummary {
  /**
   * EventSource ARN: event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;. The type segment is set by the service (aws.service for AWS
   * service events, aws.partner for partner events, webhook for webhook events) and is not part of the resource's name. The id segment is a
   * 25-character identifier generated by the service.
   *
   * @public
   */
  EventSourceArn?: string | undefined;

  /**
   * EventSource name. First character alphanumeric; the rest may add '.', '-', '_'. Names may not begin with the reserved "aws." prefix.
   * The grammar matches the ARN local-name segment in EventSourceArn (event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;), mirroring
   * EventBusName, so a name the ARN cannot represent cannot be created.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Origin type of an EventSource.
   *
   * - AWS_SERVICE_EVENTS - Events from an AWS service.
   * - PARTNER_EVENTS - Events from a partner event source.
   * - WEBHOOK_EVENTS - Events that a third-party provider sends to a webhook URL.
   *
   * @public
   */
  Type?: EventSourceType | undefined;

  /**
   * Lifecycle state of an EventSource. Revocation is reported by the Revoked flag.
   *
   * @public
   */
  State?: EventSourceState | undefined;

  /**
   * True when the bus owner has withdrawn this EventSource. Present only when true, so a bus owner listing EventSources sees at a glance
   * which ones they revoked. See DescribeEventSourceResponse$Revoked.
   *
   * @public
   */
  Revoked?: boolean | undefined;

  /**
   * The time the EventSource was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The time the EventSource was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * AWS Account Id.
   *
   * @public
   */
  EventSourceAccountId?: string | undefined;
}

/**
 * @public
 */
export interface ListEventSourcesResponse {
  /**
   * List of EventSource summaries.
   *
   * @public
   */
  EventSources?: EventSourceSummary[] | undefined;

  /**
   * Opaque pagination token returned by a List operation. Pass it back in the next request to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListResourcePoliciesRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * Opaque pagination token returned by a List operation. Pass it back in the next request to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Maximum number of results to return in one page of a List operation.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Summary of a policy attached to a resource: its name and revision ID.
 *
 * @public
 */
export interface ResourcePolicySummary {
  /**
   * Name of a policy attached to a resource. Valid values: "default" (the customer-managed policy) and "AWS_RAM" (managed exclusively by
   * AWS Resource Access Manager). Any other value is rejected.
   *
   * @public
   */
  PolicyName: string | undefined;

  /**
   * Revision ID of a resource policy. A new revision ID is generated on every successful write.
   *
   * @public
   */
  RevisionId: string | undefined;
}

/**
 * Summaries only (policy name and revision ID). Use GetResourcePolicy to retrieve a policy document.
 *
 * @public
 */
export interface ListResourcePoliciesResponse {
  /**
   * List of resource policy summaries.
   *
   * @public
   */
  PolicySummaries?: ResourcePolicySummary[] | undefined;

  /**
   * Opaque pagination token returned by a List operation. Pass it back in the next request to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSubscribersRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Name of a subscriber. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'.
   *
   * @public
   */
  NamePrefix?: string | undefined;

  /**
   * Opaque pagination token returned by a List operation. Pass it back in the next request to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * Maximum number of results to return in one page of a List operation.
   *
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * Summary of a subscriber, as returned by ListSubscribers.
 *
 * @public
 */
export interface SubscriberSummary {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a subscriber.
   *
   * @public
   */
  SubscriberArn?: string | undefined;

  /**
   * Name of a subscriber. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * ARN of the target a subscriber invokes. The resource grammar is service-neutral because target services use different separators and
   * the USI form omits region and account.
   *
   * @public
   */
  TargetArn?: string | undefined;

  /**
   * Delivery ordering mode of a subscriber: FIFO delivers events in order within an event group; UNORDERED delivers without an ordering
   * guarantee.
   *
   * @public
   */
  Type?: OrderingType | undefined;

  /**
   * True when the bus owner has revoked this subscriber. Present only when true, so a bus owner listing subscribers sees at a glance which
   * ones they revoked. See DescribeSubscriberResponse$Revoked.
   *
   * @public
   */
  Revoked?: boolean | undefined;

  /**
   * Customer-controlled run state of a subscriber, set on create or update. Distinct from the bus lifecycle vocabulary, where ACTIVE means
   * "provisioned and healthy". Delivery requires State RUNNING on a subscriber that is not revoked.
   *
   * @public
   */
  State?: SubscriberState | undefined;

  /**
   * The time the subscriber was created.
   *
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * The time the subscriber was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * AWS Account Id.
   *
   * @public
   */
  SubscriberAccountId?: string | undefined;
}

/**
 * @public
 */
export interface ListSubscribersResponse {
  /**
   * List of subscriber summaries.
   *
   * @public
   */
  Subscribers?: SubscriberSummary[] | undefined;

  /**
   * Opaque pagination token returned by a List operation. Pass it back in the next request to retrieve the next page of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * ARN for an EventBridge resource that supports tagging: event buses, subscribers, and event sources.
   *
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * Tags attached to a resource, as key-value pairs.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * System metadata for PutEvents entries. ContentType is not applicable (always application/eventbridge+json, set server-side).
 *
 * @public
 */
export interface PutEventsSystemMetadata {
  /**
   * Event group ID for FIFO ordering.
   *
   * @public
   */
  EventGroupId?: string | undefined;

  /**
   * Deduplication ID for FIFO deduplication.
   *
   * @public
   */
  DeduplicationId?: string | undefined;
}

/**
 * A single event entry in a PutEvents request.
 *
 * @public
 */
export interface PutEventsRequestEntry {
  /**
   * The source of the event. The `aws.` value prefix is service-reserved and cannot be used as a value.
   *
   * @public
   */
  Source: string | undefined;

  /**
   * Free-form detail-type classifying an event within its source.
   *
   * @public
   */
  DetailType: string | undefined;

  /**
   * The event payload, as a valid JSON string.
   *
   * @public
   */
  Detail?: string | undefined;

  /**
   * ARNs of resources the event concerns. Included in the event delivered to subscribers.
   *
   * @public
   */
  Resources?: string[] | undefined;

  /**
   * The time the event occurred. Defaults to the time the service receives the event when omitted.
   *
   * @public
   */
  Time?: Date | undefined;

  /**
   * System metadata for PutEvents entries. ContentType is not applicable (always application/eventbridge+json, set server-side).
   *
   * @public
   */
  SystemMetadata?: PutEventsSystemMetadata | undefined;
}

/**
 * @public
 */
export interface PutEventsRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn: string | undefined;

  /**
   * List of event entries to publish. Must contain at least one entry.
   *
   * @public
   */
  Entries: PutEventsRequestEntry[] | undefined;

  /**
   * Request-level deduplication settings, applied to every entry in the batch.
   *
   * @public
   */
  DeduplicationConfiguration?: DeduplicationConfiguration | undefined;
}

/**
 * Result entry for a published event. The position of each entry in the response list aligns 1:1 with the corresponding request entry.
 *
 * @public
 */
export interface PutEventsResultEntry {
  /**
   * Unique event ID assigned by the service.
   *
   * @public
   */
  EventId?: string | undefined;

  /**
   * Sequence number assigned to the message for ordering within the message group.
   *
   * @public
   */
  SequenceNumber?: string | undefined;

  /**
   * Indicates the outcome for a successfully processed publish entry.
   *
   * @public
   */
  SuccessCode?: SuccessCode | undefined;

  /**
   * Error code if the entry failed.
   *
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * Error message if the entry failed.
   *
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * @public
 */
export interface PutEventsResponse {
  /**
   * The number of entries in the batch that failed to be published.
   *
   * @public
   */
  FailedEntryCount?: number | undefined;

  /**
   * List of per-entry publish results, in the same order as the request entries.
   *
   * @public
   */
  Entries?: PutEventsResultEntry[] | undefined;
}

/**
 * System metadata for PutRawEvents entries. ContentType is required because PutRawEvents supports arbitrary binary formats.
 *
 * @public
 */
export interface PutRawEventsSystemMetadata {
  /**
   * Content type of the event data. Valid values: `application/json`, `application/avro`, `application/protobuf`,
   * `application/octet-stream`.
   *
   * @public
   */
  ContentType: string | undefined;

  /**
   * Deduplication ID for FIFO deduplication.
   *
   * @public
   */
  DeduplicationId?: string | undefined;

  /**
   * Event group ID for FIFO ordering.
   *
   * @public
   */
  EventGroupId?: string | undefined;
}

/**
 * A single event entry in a raw publish request.
 *
 * @public
 */
export interface PutRawEventsRequestEntry {
  /**
   * The event data as a base64-encoded blob. Supports binary formats.
   *
   * @public
   */
  Data: Uint8Array | undefined;

  /**
   * Metadata key-value pairs you define. Keys must be 1-128 characters and must not contain "/".
   *
   * @public
   */
  Metadata?: Record<string, string> | undefined;

  /**
   * Structured system metadata with defined properties.
   *
   * @public
   */
  SystemMetadata: PutRawEventsSystemMetadata | undefined;
}

/**
 * Authentication configuration for public Confluent Schema Registry via EventBridge Connection.
 *
 * @public
 */
export interface ConfluentPublicRegistryConfiguration {
  /**
   * EventBridge Connection ARN that provides API Key or OAuth credentials for the registry.
   *
   * @public
   */
  ConnectionArn: string | undefined;
}

/**
 * Schema registry settings used to encode open-format (Avro/Protobuf) events.
 *
 * @public
 */
export interface SchemaRegistryConfiguration {
  /**
   * Glue Schema Registry ARN, or Confluent Cloud HTTPS URL.
   *
   * @public
   */
  RegistryUri: string | undefined;

  /**
   * Required when RegistryUri is an HTTPS URL. Provides Connection-based auth for Confluent Cloud.
   *
   * @public
   */
  ConfluentPublicRegistryConfiguration?: ConfluentPublicRegistryConfiguration | undefined;
}

/**
 * @public
 */
export interface PutRawEventsRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn: string | undefined;

  /**
   * List of event entries to publish. Must contain at least one entry.
   *
   * @public
   */
  Entries: PutRawEventsRequestEntry[] | undefined;

  /**
   * Schema-registry settings for encoding open-format (Avro/Protobuf) events. Required for open-format entries; ignored for JSON entries.
   * The registry is read with the caller's credentials, so the caller needs read access to the registry it references.
   *
   * @public
   */
  SchemaRegistryConfiguration?: SchemaRegistryConfiguration | undefined;

  /**
   * Request-level deduplication settings, applied to every entry in the batch.
   *
   * @public
   */
  DeduplicationConfiguration?: DeduplicationConfiguration | undefined;
}

/**
 * Result entry for a published event. The position of each entry in the response list aligns 1:1 with the corresponding request entry,
 * enabling co-location by index.
 *
 * @public
 */
export interface PutRawEventsResultEntry {
  /**
   * Unique event ID assigned by the service. Present on successful entries.
   *
   * @public
   */
  EventId?: string | undefined;

  /**
   * Sequence number for ordering within the event group.
   *
   * @public
   */
  SequenceNumber?: string | undefined;

  /**
   * Indicates how the entry was processed. Present only on successful entries.
   *
   * @public
   */
  SuccessCode?: SuccessCode | undefined;

  /**
   * Error code if the entry failed.
   *
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * Error message if the entry failed.
   *
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * @public
 */
export interface PutRawEventsResponse {
  /**
   * The number of entries in the batch that failed to be published.
   *
   * @public
   */
  FailedEntryCount?: number | undefined;

  /**
   * List of per-entry publish results, in the same order as the request entries.
   *
   * @public
   */
  Entries?: PutRawEventsResultEntry[] | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * A resource policy document, as a JSON string. The maximum size is 389,120 bytes of UTF-8; the byte limit is enforced by the service.
   *
   * @public
   */
  PolicyDocument: string | undefined;

  /**
   * Which named policy to write. Defaults to "default", the customer-managed policy, when omitted (a write AWS Resource Access Manager
   * makes on the owner's behalf resolves to "AWS_RAM" instead). The two writers are exclusive in both directions — only Resource Access
   * Manager can write "AWS_RAM", and only the bus owner can write "default" — so naming the other party's policy fails with
   * AccessDeniedException. A well-formed name that is neither of the two fails with InvalidInputException.
   *
   * @public
   */
  PolicyName?: string | undefined;

  /**
   * The write succeeds only if the named policy's current revision ID matches this value; a policy that does not exist yet matches only the
   * sentinel "NO_POLICY" (create-only). On mismatch the operation fails with ConflictException. When omitted, the write is unconditional.
   * Every attempt stores a newly generated revision ID, so retrying an unanswered request can conflict with the caller's own earlier
   * attempt; read the policy back and compare it with the one you intended before treating a conflict as another writer's change.
   *
   * @public
   */
  ExpectedRevisionId?: string | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyResponse {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * Name of a policy attached to a resource. Valid values: "default" (the customer-managed policy) and "AWS_RAM" (managed exclusively by
   * AWS Resource Access Manager). Any other value is rejected.
   *
   * @public
   */
  PolicyName: string | undefined;

  /**
   * Absent when the write removed the policy; a removal produces no new revision.
   *
   * @public
   */
  RevisionId?: string | undefined;
}

/**
 * @public
 */
export interface RevokeResourceRequest {
  /**
   * ARN of a resource a bus owner can revoke: a subscriber or an EventSource. The pattern is the revocable subset of TaggableResourceArn;
   * buses are not revocable.
   *
   * @public
   */
  Arn: string | undefined;
}

/**
 * @public
 */
export interface RevokeResourceResponse {
  /**
   * ARN of a resource a bus owner can revoke: a subscriber or an EventSource. The pattern is the revocable subset of TaggableResourceArn;
   * buses are not revocable.
   *
   * @public
   */
  Arn?: string | undefined;
}

/**
 * A new webhook credential. Exactly one variant must be set.
 *
 * @public
 */
export type WebhookCredential =
  | WebhookCredential.BasicHttpPasswordMember
  | WebhookCredential.HmacSecretValueMember
  | WebhookCredential.StaticTokenSecretValueMember
  | WebhookCredential.$UnknownMember;

/**
 * @public
 */
export namespace WebhookCredential {
  /**
   * The new token for static token authentication.
   *
   * @public
   */
  export interface StaticTokenSecretValueMember {
    StaticTokenSecretValue: string;
    BasicHttpPassword?: never;
    HmacSecretValue?: never;
    $unknown?: never;
  }

  /**
   * The new password for HTTP Basic authentication. The username does not change.
   *
   * @public
   */
  export interface BasicHttpPasswordMember {
    StaticTokenSecretValue?: never;
    BasicHttpPassword: string;
    HmacSecretValue?: never;
    $unknown?: never;
  }

  /**
   * The new HMAC secret, in the SecretEncoding of the EventSource. With BASE64, EventBridge removes a leading "whsec_". The key must be 16
   * to 512 bytes; with BASE64 SecretEncoding, this is measured after decoding.
   *
   * @public
   */
  export interface HmacSecretValueMember {
    StaticTokenSecretValue?: never;
    BasicHttpPassword?: never;
    HmacSecretValue: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    StaticTokenSecretValue?: never;
    BasicHttpPassword?: never;
    HmacSecretValue?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    StaticTokenSecretValue: (value: string) => T;
    BasicHttpPassword: (value: string) => T;
    HmacSecretValue: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface RotateWebhookCredentialsRequest {
  /**
   * The ARN of the webhook EventSource.
   *
   * @public
   */
  EventSourceArn: string | undefined;

  /**
   * The new credential. Set the member that matches the authentication type of the EventSource. If you set a member that does not match the
   * authentication type, EventBridge returns InvalidInputException. If you omit Credential, EventBridge generates a value.
   *
   * @public
   */
  Credential?: WebhookCredential | undefined;

  /**
   * Unique, case-sensitive identifier that ensures the idempotency of the request. The SDK generates one automatically when the field is
   * omitted.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface RotateWebhookCredentialsResponse {
  /**
   * The ARN of the AWS Secrets Manager secret that holds the credential. It doesn't change when the credential is rotated.
   *
   * @public
   */
  SecretArn: string | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * ARN for an EventBridge resource that supports tagging: event buses, subscribers, and event sources.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * Tags attached to a resource, as key-value pairs.
   *
   * @public
   */
  Tags: Record<string, string> | undefined;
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
   * ARN for an EventBridge resource that supports tagging: event buses, subscribers, and event sources.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * List of tag keys.
   *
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
export interface UpdateEventBusRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn: string | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Encryption configuration for an event bus.
   *
   * @public
   */
  EncryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Event storage configuration for an event bus.
   *
   * @public
   */
  StorageConfiguration?: StorageConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateEventBusResponse {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Name of an event bus. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'. The
   * grammar matches the name segment of EventBusArn (event-busv2/&lt;name&gt;/&lt;id&gt;), so every valid name can be represented in the
   * bus's ARN. The same type is used everywhere a bus name appears.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Encryption configuration for an event bus.
   *
   * @public
   */
  EncryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * Event storage configuration of an event bus, as returned on reads.
   *
   * @public
   */
  StorageConfiguration?: StorageConfigurationOutput | undefined;

  /**
   * Lifecycle state of an event bus.
   *
   * - CREATING: Bus creation is in progress.
   * - CREATE_FAILED: Bus creation failed; see StateReason. The bus cannot be recovered or recreated in place: delete it with
   *   DeleteEventBus, then create a new bus.
   * - ACTIVE: Bus is fully operational and can accept events.
   * - UPDATING: Bus update is in progress.
   * - UPDATE_FAILED: Bus update failed; the bus remains operational with its previous configuration.
   * - DELETING: Bus deletion is actively in progress.
   * - DELETE_FAILED: Bus deletion failed; see StateReason. Retry DeleteEventBus after removing subscribers and event sources.
   *
   * @public
   */
  State?: BusState | undefined;

  /**
   * Human-readable explanation of why an event bus is in its current State. Omitted when the bus is in a normal operational state (ACTIVE).
   * It stands in for the error response an asynchronous failure cannot return, so it applies only to resources with an asynchronous
   * lifecycle: event buses. EventSources and subscribers are provisioned synchronously and report failures directly on the request.
   *
   * @public
   */
  StateReason?: string | undefined;

  /**
   * The time the event bus was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * @public
 */
export interface UpdateEventSourceRequest {
  /**
   * EventSource ARN: event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;. The type segment is set by the service (aws.service for AWS
   * service events, aws.partner for partner events, webhook for webhook events) and is not part of the resource's name. The id segment is a
   * 25-character identifier generated by the service.
   *
   * @public
   */
  EventSourceArn: string | undefined;

  /**
   * Discriminated EventSource configuration. Exactly one variant must be set.
   *
   * @public
   */
  Configuration?: EventSourceConfiguration | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateEventSourceResponse {
  /**
   * EventSource ARN: event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;. The type segment is set by the service (aws.service for AWS
   * service events, aws.partner for partner events, webhook for webhook events) and is not part of the resource's name. The id segment is a
   * 25-character identifier generated by the service.
   *
   * @public
   */
  EventSourceArn?: string | undefined;

  /**
   * EventSource name. First character alphanumeric; the rest may add '.', '-', '_'. Names may not begin with the reserved "aws." prefix.
   * The grammar matches the ARN local-name segment in EventSourceArn (event-sourcev2/&lt;type&gt;/&lt;name&gt;/&lt;id&gt;), mirroring
   * EventBusName, so a name the ARN cannot represent cannot be created.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Lifecycle state of an EventSource. Revocation is reported by the Revoked flag.
   *
   * @public
   */
  State?: EventSourceState | undefined;

  /**
   * The time the EventSource was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;
}

/**
 * Update-able configuration for how the subscriber invokes its target.
 *
 * @public
 */
export interface UpdateInvokeConfiguration {
  /**
   * IAM role the service assumes to invoke the target. Must belong to the calling account.
   *
   * @public
   */
  RoleArn: string | undefined;

  /**
   * Lambda invocation parameters for subscribers. Values are forwarded to the Lambda Invoke API. Every string member accepts a literal or a
   * JSONata expression (e.g. "\{% $events.Data.qualifier %\}").
   *
   * @public
   */
  LambdaParameters?: LambdaParameters | undefined;

  /**
   * SQS invocation parameters for subscribers. Values are forwarded to the SQS SendMessageBatch API. All scalar values accept a literal or
   * a JSONata expression (e.g. "\{% $events.Data.groupId %\}").
   *
   * @public
   */
  SqsParameters?: SqsParameters | undefined;

  /**
   * SNS invocation parameters for subscribers. Values are forwarded to the SNS PublishBatch API. All scalar values accept a literal or a
   * JSONata expression (e.g. "\{% $events.Data.groupId %\}").
   *
   * @public
   */
  SnsParameters?: SnsParameters | undefined;

  /**
   * Kinesis Data Streams invocation parameters for subscribers. Values are forwarded to the Kinesis PutRecords API. All scalar values
   * accept a literal or a JSONata expression (e.g. "\{% $events.Data.partitionKey %\}").
   *
   * @public
   */
  KinesisParameters?: KinesisParameters | undefined;

  /**
   * Step Functions invocation parameters for subscribers. Values are forwarded to the Step Functions StartExecution or StartSyncExecution
   * API. Every string member accepts a literal or a JSONata expression (e.g. "\{% $events.Data.executionName %\}").
   *
   * @public
   */
  StepFunctionsParameters?: StepFunctionsParameters | undefined;

  /**
   * HTTP invocation parameters for subscribers (API Gateway / API Destination). Values are forwarded to the HTTP endpoint.
   *
   * @public
   */
  HttpParameters?: HttpParameters | undefined;

  /**
   * Parameters for USI (Universal Service Integration) targets. Used when TargetArn is in the format
   * arn:aws:events:::aws-sdk:\{service\}:\{apiAction\}
   *
   * @public
   */
  UniversalTargetParameters?: UniversalTargetParameters | undefined;

  /**
   * Parameters for forwarding events to another EventBridge event bus.
   *
   * @public
   */
  EventBusV2Parameters?: EventBusV2Parameters | undefined;

  /**
   * MSK (Apache Kafka) invocation parameters for subscribers targeting an Amazon MSK cluster.
   *
   * @public
   */
  MskParameters?: MskParameters | undefined;
}

/**
 * @public
 */
export interface UpdateSubscriberRequest {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a subscriber.
   *
   * @public
   */
  SubscriberArn: string | undefined;

  /**
   * Free-text description. Used by every resource type that has one: event buses, subscribers, and event sources.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Customer-controlled run state of a subscriber, set on create or update. Distinct from the bus lifecycle vocabulary, where ACTIVE means
   * "provisioned and healthy". Delivery requires State RUNNING on a subscriber that is not revoked.
   *
   * @public
   */
  State?: SubscriberState | undefined;

  /**
   * Position from which delivery resumes when a subscriber is unpaused. Honored only on an UpdateSubscriber call that transitions State
   * from STOPPED to RUNNING (unpause); ignored on any other call and not accepted on Create. Defaults to LAST_PROCESSED when omitted.
   *
   * @public
   */
  ResumePosition?: ResumePosition | undefined;

  /**
   * Update-able configuration for how the subscriber invokes its target.
   *
   * @public
   */
  InvokeConfiguration?: UpdateInvokeConfiguration | undefined;

  /**
   * Configuration for filtering events delivered to a subscriber. On CreateSubscriber, Filters is required and must contain at least one
   * Filter with a non-empty Pattern. On UpdateSubscriber, an empty `FilterConfiguration:\{\}` clears the existing filter. Any non-empty
   * shape (including `\{Language:X\}` without Filters) must contain a valid Filters list — same contract as CreateSubscriber. A non-empty
   * Filters list overwrites; an omitted FilterConfiguration preserves existing state. All Filters are implicitly ANDed — an event must
   * match every Filter to be delivered.
   *
   * @public
   */
  FilterConfiguration?: FilterConfiguration | undefined;

  /**
   * Batching configuration for a subscriber.
   *
   * @public
   */
  BatchConfiguration?: BatchConfiguration | undefined;

  /**
   * Transformer configuration for a subscriber.
   *
   * @public
   */
  Transformer?: Transformer | undefined;

  /**
   * Retry policy for a subscriber.
   *
   * @public
   */
  RetryPolicy?: RetryPolicy | undefined;

  /**
   * On-failure configuration: where a failed delivery is sent. Shared by the subscriber and the EventSource.
   *
   * @public
   */
  OnFailureConfiguration?: OnFailureConfiguration | undefined;

  /**
   * Log configuration for a subscriber.
   *
   * @public
   */
  LogConfiguration?: LogConfiguration | undefined;
}

/**
 * @public
 */
export interface UpdateSubscriberResponse {
  /**
   * The Amazon Resource Name (ARN) that uniquely identifies a subscriber.
   *
   * @public
   */
  SubscriberArn?: string | undefined;

  /**
   * Name of a subscriber. The first character must be alphanumeric; the remaining characters may also include '.', '-', and '_'.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) that uniquely identifies an event bus.
   *
   * @public
   */
  EventBusArn?: string | undefined;

  /**
   * Delivery ordering mode of a subscriber: FIFO delivers events in order within an event group; UNORDERED delivers without an ordering
   * guarantee.
   *
   * @public
   */
  Type?: OrderingType | undefined;

  /**
   * Starting position for a subscriber.
   *
   * @public
   */
  StartingPosition?: StartingPosition | undefined;

  /**
   * Point-in-time configuration for a subscriber. Only applicable when StartingPosition is POINT_IN_TIME.
   *
   * @public
   */
  PointInTimeConfiguration?: PointInTimeConfiguration | undefined;

  /**
   * Customer-controlled run state of a subscriber, set on create or update. Distinct from the bus lifecycle vocabulary, where ACTIVE means
   * "provisioned and healthy". Delivery requires State RUNNING on a subscriber that is not revoked.
   *
   * @public
   */
  State?: SubscriberState | undefined;

  /**
   * The time the subscriber was last modified.
   *
   * @public
   */
  LastModifiedTime?: Date | undefined;

  /**
   * Values EventBridge manages for a subscriber that depend on its target type. Only the member for the subscriber's target type is set.
   * Returned in responses only; the customer never supplies these values.
   *
   * @public
   */
  SubscriberDetails?: SubscriberDetails | undefined;
}
