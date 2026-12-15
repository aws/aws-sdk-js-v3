// smithy-typescript generated code
import type { DocumentType as __DocumentType } from "@smithy/types";

import type {
  AmountMode,
  BlockchainChainId,
  BuyerApprovalStatus,
  CaptureStatus,
  CaptureStrategy,
  CryptoWalletNetwork,
  Currency,
  DescriptorType,
  EventFilterCondition,
  ExtractionJobStatus,
  ExtractionMode,
  HarnessConversationRole,
  HarnessHookDecision,
  HarnessHookEventType,
  HarnessStopReason,
  HarnessToolType,
  HarnessToolUseStatus,
  HarnessToolUseType,
  InstrumentBalanceToken,
  JwkEllipticCurve,
  JwkKeyType,
  MemoryRecordOperatorType,
  MemoryRecordStatus,
  OAuthGrantType,
  OperatorType,
  PaymentInstrumentStatus,
  PaymentInstrumentType,
  PaymentIntentCurrency,
  PaymentIntentStatus,
  PaymentSessionStatus,
  PaymentStatus,
  PaymentType,
  RecordExpiryAction,
  RegistryRecordStatus,
  Role,
} from "./enums";
import type { InternalServerException, RuntimeClientError, ValidationException } from "./errors";
import type {
  A2aDescriptor,
  ActorSummary,
  AgentSkillsDescriptor,
  HarnessMessage,
  HarnessModelConfiguration,
  HarnessSkillAwsSkillsSource,
  HarnessSkillGitSource,
  Unit,
} from "./models_0";

/**
 * An S3 source for a skill.
 *
 * @public
 */
export interface HarnessSkillS3Source {
  /**
   * The S3 URI pointing to the skill directory (e.g., s3://bucket/skills/my-skill/).
   *
   * @public
   */
  uri: string | undefined;
}

/**
 * A skill available to the agent.
 *
 * @public
 */
export type HarnessSkill =
  | HarnessSkill.AwsSkillsMember
  | HarnessSkill.GitMember
  | HarnessSkill.PathMember
  | HarnessSkill.S3Member
  | HarnessSkill.$UnknownMember;

/**
 * @public
 */
export namespace HarnessSkill {
  /**
   * The filesystem path to the skill definition.
   *
   * @public
   */
  export interface PathMember {
    path: string;
    s3?: never;
    git?: never;
    awsSkills?: never;
    $unknown?: never;
  }

  /**
   * An S3 source containing the skill.
   *
   * @public
   */
  export interface S3Member {
    path?: never;
    s3: HarnessSkillS3Source;
    git?: never;
    awsSkills?: never;
    $unknown?: never;
  }

  /**
   * A git repository containing the skill.
   *
   * @public
   */
  export interface GitMember {
    path?: never;
    s3?: never;
    git: HarnessSkillGitSource;
    awsSkills?: never;
    $unknown?: never;
  }

  /**
   * Amazon Web Services Skills baked into the Harness's underlying Runtime.
   *
   * @public
   */
  export interface AwsSkillsMember {
    path?: never;
    s3?: never;
    git?: never;
    awsSkills: HarnessSkillAwsSkillsSource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    path?: never;
    s3?: never;
    git?: never;
    awsSkills?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    path: (value: string) => T;
    s3: (value: HarnessSkillS3Source) => T;
    git: (value: HarnessSkillGitSource) => T;
    awsSkills: (value: HarnessSkillAwsSkillsSource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A content block in the system prompt.
 *
 * @public
 */
export type HarnessSystemContentBlock =
  | HarnessSystemContentBlock.TextMember
  | HarnessSystemContentBlock.$UnknownMember;

/**
 * @public
 */
export namespace HarnessSystemContentBlock {
  /**
   * The text content of the system prompt block.
   *
   * @public
   */
  export interface TextMember {
    text: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    text?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    text: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Configuration for AgentCore Browser.
 *
 * @public
 */
export interface HarnessAgentCoreBrowserConfig {
  /**
   * If not populated, the built-in Browser ARN is used.
   *
   * @public
   */
  browserArn?: string | undefined;
}

/**
 * Configuration for AgentCore Code Interpreter.
 *
 * @public
 */
export interface HarnessAgentCoreCodeInterpreterConfig {
  /**
   * If not populated, the built-in Code Interpreter ARN is used.
   *
   * @public
   */
  codeInterpreterArn?: string | undefined;
}

/**
 * Configuration for an OAuth 2.0 credential provider used to authenticate tool calls.
 *
 * @public
 */
export interface OAuthCredentialProvider {
  /**
   * The ARN of the OAuth 2.0 credential provider in AgentCore Identity.
   *
   * @public
   */
  providerArn: string | undefined;

  /**
   * The OAuth 2.0 scopes to request when obtaining an access token.
   *
   * @public
   */
  scopes: string[] | undefined;

  /**
   * Additional custom parameters to include in the OAuth 2.0 token request.
   *
   * @public
   */
  customParameters?: Record<string, string> | undefined;

  /**
   * The OAuth 2.0 grant type to use for authentication.
   *
   * @public
   */
  grantType?: OAuthGrantType | undefined;

  /**
   * The default return URL for the OAuth 2.0 authorization flow.
   *
   * @public
   */
  defaultReturnUrl?: string | undefined;

  /**
   * Scope discovery is not supported for outbound authentication from a harness to an AgentCore Gateway.
   *
   * @public
   */
  enableScopeDiscovery?: boolean | undefined;
}

/**
 * Authentication method for calling a Gateway.
 *
 * @public
 */
export type HarnessGatewayOutboundAuth =
  | HarnessGatewayOutboundAuth.AwsIamMember
  | HarnessGatewayOutboundAuth.NoneMember
  | HarnessGatewayOutboundAuth.OauthMember
  | HarnessGatewayOutboundAuth.$UnknownMember;

/**
 * @public
 */
export namespace HarnessGatewayOutboundAuth {
  /**
   * SigV4-sign requests using the agent's execution role.
   *
   * @public
   */
  export interface AwsIamMember {
    awsIam: Unit;
    none?: never;
    oauth?: never;
    $unknown?: never;
  }

  /**
   * No authentication.
   *
   * @public
   */
  export interface NoneMember {
    awsIam?: never;
    none: Unit;
    oauth?: never;
    $unknown?: never;
  }

  /**
   * OAuth 2.0 authentication via AgentCore Identity.
   *
   * The `AUTHORIZATION_CODE` grant type is not supported for outbound authentication from a harness to an AgentCore Gateway, even when
   * `defaultReturnUrl` is specified.
   *
   * Scope discovery (`enableScopeDiscovery`) is not supported for outbound authentication from a harness to an AgentCore Gateway.
   *
   * @public
   */
  export interface OauthMember {
    awsIam?: never;
    none?: never;
    oauth: OAuthCredentialProvider;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    awsIam?: never;
    none?: never;
    oauth?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    awsIam: (value: Unit) => T;
    none: (value: Unit) => T;
    oauth: (value: OAuthCredentialProvider) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Configuration for AgentCore Gateway.
 *
 * @public
 */
export interface HarnessAgentCoreGatewayConfig {
  /**
   * The ARN of the desired AgentCore Gateway.
   *
   * @public
   */
  gatewayArn: string | undefined;

  /**
   * How harness authenticates to this Gateway. Defaults to AWS_IAM (SigV4) if omitted.
   *
   * @public
   */
  outboundAuth?: HarnessGatewayOutboundAuth | undefined;
}

/**
 * Configuration for an inline function tool. When the agent calls this tool, the tool call is returned to the caller for external
 * execution.
 *
 * @public
 */
export interface HarnessInlineFunctionConfig {
  /**
   * Description of what the tool does, provided to the model.
   *
   * @public
   */
  description: string | undefined;

  /**
   * JSON Schema describing the tool's input parameters.
   *
   * @public
   */
  inputSchema: __DocumentType | undefined;
}

/**
 * An IAM credential provider for authenticating requests. This structure contains the configuration for authenticating with a target
 * endpoint using IAM credentials and SigV4 signing.
 *
 * @public
 */
export interface IamCredentialProvider {
  /**
   * The name of the Amazon Web Services service used for SigV4 signing. This value identifies the service to authenticate with when sending
   * requests to the target endpoint.
   *
   * @public
   */
  service: string | undefined;

  /**
   * The Amazon Web Services Region used for SigV4 signing. If not specified, defaults to the Region of the resource that makes the request.
   *
   * @public
   */
  region?: string | undefined;
}

/**
 * Authentication method for calling a remote MCP server.
 *
 * @public
 */
export type HarnessRemoteMcpOutboundAuth =
  | HarnessRemoteMcpOutboundAuth.AwsIamMember
  | HarnessRemoteMcpOutboundAuth.NoneMember
  | HarnessRemoteMcpOutboundAuth.$UnknownMember;

/**
 * @public
 */
export namespace HarnessRemoteMcpOutboundAuth {
  /**
   * Sign requests to the remote MCP server with Signature Version 4 (SigV4) using the harness execution role. If you don't specify a
   * Region, the harness Region is used.
   *
   * @public
   */
  export interface AwsIamMember {
    awsIam: IamCredentialProvider;
    none?: never;
    $unknown?: never;
  }

  /**
   * No authentication.
   *
   * @public
   */
  export interface NoneMember {
    awsIam?: never;
    none: Unit;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    awsIam?: never;
    none?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    awsIam: (value: IamCredentialProvider) => T;
    none: (value: Unit) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Configuration for connecting to a remote MCP server.
 *
 * @public
 */
export interface HarnessRemoteMcpConfig {
  /**
   * URL of the MCP endpoint.
   *
   * @public
   */
  url: string | undefined;

  /**
   * Custom headers to include when connecting to the remote MCP server.
   *
   * @public
   */
  headers?: Record<string, string> | undefined;

  /**
   * How the harness authenticates to this MCP server. Defaults to no authentication.
   *
   * @public
   */
  outboundAuth?: HarnessRemoteMcpOutboundAuth | undefined;
}

/**
 * Configuration union for different tool types.
 *
 * @public
 */
export type HarnessToolConfiguration =
  | HarnessToolConfiguration.AgentCoreBrowserMember
  | HarnessToolConfiguration.AgentCoreCodeInterpreterMember
  | HarnessToolConfiguration.AgentCoreGatewayMember
  | HarnessToolConfiguration.InlineFunctionMember
  | HarnessToolConfiguration.RemoteMcpMember
  | HarnessToolConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace HarnessToolConfiguration {
  /**
   * Configuration for remote MCP server.
   *
   * @public
   */
  export interface RemoteMcpMember {
    remoteMcp: HarnessRemoteMcpConfig;
    agentCoreBrowser?: never;
    agentCoreGateway?: never;
    inlineFunction?: never;
    agentCoreCodeInterpreter?: never;
    $unknown?: never;
  }

  /**
   * Configuration for AgentCore Browser.
   *
   * @public
   */
  export interface AgentCoreBrowserMember {
    remoteMcp?: never;
    agentCoreBrowser: HarnessAgentCoreBrowserConfig;
    agentCoreGateway?: never;
    inlineFunction?: never;
    agentCoreCodeInterpreter?: never;
    $unknown?: never;
  }

  /**
   * Configuration for AgentCore Gateway.
   *
   * @public
   */
  export interface AgentCoreGatewayMember {
    remoteMcp?: never;
    agentCoreBrowser?: never;
    agentCoreGateway: HarnessAgentCoreGatewayConfig;
    inlineFunction?: never;
    agentCoreCodeInterpreter?: never;
    $unknown?: never;
  }

  /**
   * Configuration for an inline function tool.
   *
   * @public
   */
  export interface InlineFunctionMember {
    remoteMcp?: never;
    agentCoreBrowser?: never;
    agentCoreGateway?: never;
    inlineFunction: HarnessInlineFunctionConfig;
    agentCoreCodeInterpreter?: never;
    $unknown?: never;
  }

  /**
   * Configuration for AgentCore Code Interpreter.
   *
   * @public
   */
  export interface AgentCoreCodeInterpreterMember {
    remoteMcp?: never;
    agentCoreBrowser?: never;
    agentCoreGateway?: never;
    inlineFunction?: never;
    agentCoreCodeInterpreter: HarnessAgentCoreCodeInterpreterConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    remoteMcp?: never;
    agentCoreBrowser?: never;
    agentCoreGateway?: never;
    inlineFunction?: never;
    agentCoreCodeInterpreter?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    remoteMcp: (value: HarnessRemoteMcpConfig) => T;
    agentCoreBrowser: (value: HarnessAgentCoreBrowserConfig) => T;
    agentCoreGateway: (value: HarnessAgentCoreGatewayConfig) => T;
    inlineFunction: (value: HarnessInlineFunctionConfig) => T;
    agentCoreCodeInterpreter: (value: HarnessAgentCoreCodeInterpreterConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A tool available to the agent loop.
 *
 * @public
 */
export interface HarnessTool {
  /**
   * The type of tool.
   *
   * @public
   */
  type: HarnessToolType | undefined;

  /**
   * Unique name for the tool. If not provided, a name will be inferred or generated.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Tool-specific configuration.
   *
   * @public
   */
  config?: HarnessToolConfiguration | undefined;
}

/**
 * @public
 */
export interface InvokeHarnessRequest {
  /**
   * The ARN of the harness to invoke.
   *
   * @public
   */
  harnessArn: string | undefined;

  /**
   * The endpoint name to invoke. If omitted, the DEFAULT endpoint is used.
   *
   * @public
   */
  qualifier?: string | undefined;

  /**
   * The session ID for the invocation. Use the same session ID across requests to continue a conversation.
   *
   * @public
   */
  runtimeSessionId: string | undefined;

  /**
   * An identifier for the end user making the request. This value is passed through to the runtime container.
   *
   * @public
   */
  runtimeUserId?: string | undefined;

  /**
   * W3C trace context parent header containing version, trace ID, parent span ID, and trace flags.
   *
   * @public
   */
  traceParent?: string | undefined;

  /**
   * W3C trace context state header for vendor-specific trace information.
   *
   * @public
   */
  traceState?: string | undefined;

  /**
   * Trace ID for maintaining observability through the operation.
   *
   * @public
   */
  traceId?: string | undefined;

  /**
   * W3C Baggage header for user-defined context propagation. Format: key1=value1,key2=value2
   *
   * @public
   */
  baggage?: string | undefined;

  /**
   * The messages to send to the agent.
   *
   * @public
   */
  messages: HarnessMessage[] | undefined;

  /**
   * The model configuration to use for this invocation. If specified, overrides the harness default.
   *
   * @public
   */
  model?: HarnessModelConfiguration | undefined;

  /**
   * The system prompt to use for this invocation. If specified, overrides the harness default.
   *
   * @public
   */
  systemPrompt?: HarnessSystemContentBlock[] | undefined;

  /**
   * The tools available to the agent for this invocation. If specified, overrides the harness default.
   *
   * @public
   */
  tools?: HarnessTool[] | undefined;

  /**
   * The skills available to the agent for this invocation. If specified, overrides the harness default.
   *
   * @public
   */
  skills?: HarnessSkill[] | undefined;

  /**
   * The tools that the agent is allowed to use for this invocation. If specified, overrides the harness default.
   *
   * @public
   */
  allowedTools?: string[] | undefined;

  /**
   * The maximum number of iterations the agent loop can execute. If specified, overrides the harness default.
   *
   * @public
   */
  maxIterations?: number | undefined;

  /**
   * The maximum number of tokens the agent can generate per iteration. If specified, overrides the harness default.
   *
   * @public
   */
  maxTokens?: number | undefined;

  /**
   * The maximum duration in seconds for the agent loop execution. If specified, overrides the harness default.
   *
   * @public
   */
  timeoutSeconds?: number | undefined;

  /**
   * The actor ID for memory operations. Overrides the actor ID configured on the harness.
   *
   * @public
   */
  actorId?: string | undefined;
}

/**
 * A delta update to a reasoning content block.
 *
 * @public
 */
export type HarnessReasoningContentBlockDelta =
  | HarnessReasoningContentBlockDelta.RedactedContentMember
  | HarnessReasoningContentBlockDelta.SignatureMember
  | HarnessReasoningContentBlockDelta.TextMember
  | HarnessReasoningContentBlockDelta.$UnknownMember;

/**
 * @public
 */
export namespace HarnessReasoningContentBlockDelta {
  /**
   * Reasoning text delta.
   *
   * @public
   */
  export interface TextMember {
    text: string;
    redactedContent?: never;
    signature?: never;
    $unknown?: never;
  }

  /**
   * Redacted reasoning content.
   *
   * @public
   */
  export interface RedactedContentMember {
    text?: never;
    redactedContent: Uint8Array;
    signature?: never;
    $unknown?: never;
  }

  /**
   * Signature for the reasoning content.
   *
   * @public
   */
  export interface SignatureMember {
    text?: never;
    redactedContent?: never;
    signature: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    text?: never;
    redactedContent?: never;
    signature?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    text: (value: string) => T;
    redactedContent: (value: Uint8Array) => T;
    signature: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A delta update to a tool result content block.
 *
 * @public
 */
export type HarnessToolResultBlockDelta =
  | HarnessToolResultBlockDelta.JsonMember
  | HarnessToolResultBlockDelta.TextMember
  | HarnessToolResultBlockDelta.$UnknownMember;

/**
 * @public
 */
export namespace HarnessToolResultBlockDelta {
  /**
   * A text tool result delta.
   *
   * @public
   */
  export interface TextMember {
    text: string;
    json?: never;
    $unknown?: never;
  }

  /**
   * A JSON tool result delta.
   *
   * @public
   */
  export interface JsonMember {
    text?: never;
    json: __DocumentType;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    text?: never;
    json?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    text: (value: string) => T;
    json: (value: __DocumentType) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Delta payload for a tool result metadata.
 *
 * @public
 */
export interface HarnessToolResultMetadataBlockDelta {
  /**
   * The partial JSON-string fragment of the tool result metadata.
   *
   * @public
   */
  metadata: string | undefined;
}

/**
 * Delta payload for tool use input.
 *
 * @public
 */
export interface HarnessToolUseBlockDelta {
  /**
   * The partial JSON input for the tool call.
   *
   * @public
   */
  input: string | undefined;
}

/**
 * A delta update to a content block.
 *
 * @public
 */
export type HarnessContentBlockDelta =
  | HarnessContentBlockDelta.ReasoningContentMember
  | HarnessContentBlockDelta.TextMember
  | HarnessContentBlockDelta.ToolResultMember
  | HarnessContentBlockDelta.ToolResultMetadataMember
  | HarnessContentBlockDelta.ToolUseMember
  | HarnessContentBlockDelta.$UnknownMember;

/**
 * @public
 */
export namespace HarnessContentBlockDelta {
  /**
   * A text delta.
   *
   * @public
   */
  export interface TextMember {
    text: string;
    toolUse?: never;
    toolResult?: never;
    reasoningContent?: never;
    toolResultMetadata?: never;
    $unknown?: never;
  }

  /**
   * A tool use input delta.
   *
   * @public
   */
  export interface ToolUseMember {
    text?: never;
    toolUse: HarnessToolUseBlockDelta;
    toolResult?: never;
    reasoningContent?: never;
    toolResultMetadata?: never;
    $unknown?: never;
  }

  /**
   * A tool result delta.
   *
   * @public
   */
  export interface ToolResultMember {
    text?: never;
    toolUse?: never;
    toolResult: HarnessToolResultBlockDelta[];
    reasoningContent?: never;
    toolResultMetadata?: never;
    $unknown?: never;
  }

  /**
   * A reasoning content delta.
   *
   * @public
   */
  export interface ReasoningContentMember {
    text?: never;
    toolUse?: never;
    toolResult?: never;
    reasoningContent: HarnessReasoningContentBlockDelta;
    toolResultMetadata?: never;
    $unknown?: never;
  }

  /**
   * A tool result metadata delta.
   *
   * @public
   */
  export interface ToolResultMetadataMember {
    text?: never;
    toolUse?: never;
    toolResult?: never;
    reasoningContent?: never;
    toolResultMetadata: HarnessToolResultMetadataBlockDelta;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    text?: never;
    toolUse?: never;
    toolResult?: never;
    reasoningContent?: never;
    toolResultMetadata?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    text: (value: string) => T;
    toolUse: (value: HarnessToolUseBlockDelta) => T;
    toolResult: (value: HarnessToolResultBlockDelta[]) => T;
    reasoningContent: (value: HarnessReasoningContentBlockDelta) => T;
    toolResultMetadata: (value: HarnessToolResultMetadataBlockDelta) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Event containing a delta update to a content block.
 *
 * @public
 */
export interface HarnessContentBlockDeltaEvent {
  /**
   * The index of the content block being updated.
   *
   * @public
   */
  contentBlockIndex: number | undefined;

  /**
   * The delta payload.
   *
   * @public
   */
  delta: HarnessContentBlockDelta | undefined;
}

/**
 * Start payload for a tool result content block.
 *
 * @public
 */
export interface HarnessToolResultBlockStart {
  /**
   * The tool use ID that this result corresponds to.
   *
   * @public
   */
  toolUseId: string | undefined;

  /**
   * The status of the tool execution.
   *
   * @public
   */
  status?: HarnessToolUseStatus | undefined;
}

/**
 * Start payload for a tool use content block.
 *
 * @public
 */
export interface HarnessToolUseBlockStart {
  /**
   * The unique ID of this tool use.
   *
   * @public
   */
  toolUseId: string | undefined;

  /**
   * The name of the tool being called.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The type of tool use.
   *
   * @public
   */
  type?: HarnessToolUseType | undefined;

  /**
   * The name of the MCP server providing this tool.
   *
   * @public
   */
  serverName?: string | undefined;
}

/**
 * The start payload for a content block.
 *
 * @public
 */
export type HarnessContentBlockStart =
  | HarnessContentBlockStart.ToolResultMember
  | HarnessContentBlockStart.ToolUseMember
  | HarnessContentBlockStart.$UnknownMember;

/**
 * @public
 */
export namespace HarnessContentBlockStart {
  /**
   * Start of a tool use content block.
   *
   * @public
   */
  export interface ToolUseMember {
    toolUse: HarnessToolUseBlockStart;
    toolResult?: never;
    $unknown?: never;
  }

  /**
   * Start of a tool result content block.
   *
   * @public
   */
  export interface ToolResultMember {
    toolUse?: never;
    toolResult: HarnessToolResultBlockStart;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    toolUse?: never;
    toolResult?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    toolUse: (value: HarnessToolUseBlockStart) => T;
    toolResult: (value: HarnessToolResultBlockStart) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Event indicating the start of a content block.
 *
 * @public
 */
export interface HarnessContentBlockStartEvent {
  /**
   * The index of the content block within the message.
   *
   * @public
   */
  contentBlockIndex: number | undefined;

  /**
   * The content block start payload.
   *
   * @public
   */
  start: HarnessContentBlockStart | undefined;
}

/**
 * Event indicating the end of a content block.
 *
 * @public
 */
export interface HarnessContentBlockStopEvent {
  /**
   * The index of the content block that ended.
   *
   * @public
   */
  contentBlockIndex: number | undefined;
}

/**
 * A lifecycle hook event emitted in the invocation stream for visibility into hook decisions.
 *
 * @public
 */
export interface HarnessHookEvent {
  /**
   * The unique identifier for this hook event.
   *
   * @public
   */
  hookEventId: string | undefined;

  /**
   * The name of the hook that ran.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The type of lifecycle hook event.
   *
   * @public
   */
  type: HarnessHookEventType | undefined;

  /**
   * The decision applied to the hook event. This field is present only for blocking Lambda targets.
   *
   * @public
   */
  decision?: HarnessHookDecision | undefined;

  /**
   * The optional reason for the applied decision.
   *
   * @public
   */
  reason?: string | undefined;
}

/**
 * Event indicating the start of a message.
 *
 * @public
 */
export interface HarnessMessageStartEvent {
  /**
   * The role of the message sender.
   *
   * @public
   */
  role: HarnessConversationRole | undefined;
}

/**
 * Event indicating the end of a message.
 *
 * @public
 */
export interface HarnessMessageStopEvent {
  /**
   * The reason the agent stopped generating.
   *
   * @public
   */
  stopReason: HarnessStopReason | undefined;
}

/**
 * Latency metrics for the invocation.
 *
 * @public
 */
export interface HarnessStreamMetrics {
  /**
   * The end-to-end latency of the invocation in milliseconds.
   *
   * @public
   */
  latencyMs: number | undefined;
}

/**
 * Token usage counts for the invocation.
 *
 * @public
 */
export interface HarnessTokenUsage {
  /**
   * The number of input tokens consumed.
   *
   * @public
   */
  inputTokens: number | undefined;

  /**
   * The number of output tokens generated.
   *
   * @public
   */
  outputTokens: number | undefined;

  /**
   * The total number of tokens consumed.
   *
   * @public
   */
  totalTokens: number | undefined;

  /**
   * The number of input tokens read from cache.
   *
   * @public
   */
  cacheReadInputTokens?: number | undefined;

  /**
   * The number of input tokens written to cache.
   *
   * @public
   */
  cacheWriteInputTokens?: number | undefined;
}

/**
 * Token usage and latency metrics for the invocation.
 *
 * @public
 */
export interface HarnessMetadataEvent {
  /**
   * Token usage counts.
   *
   * @public
   */
  usage: HarnessTokenUsage | undefined;

  /**
   * Latency metrics.
   *
   * @public
   */
  metrics: HarnessStreamMetrics | undefined;
}

/**
 * The streaming events returned by a harness invocation.
 *
 * @public
 */
export type InvokeHarnessStreamOutput =
  | InvokeHarnessStreamOutput.ContentBlockDeltaMember
  | InvokeHarnessStreamOutput.ContentBlockStartMember
  | InvokeHarnessStreamOutput.ContentBlockStopMember
  | InvokeHarnessStreamOutput.HookEventMember
  | InvokeHarnessStreamOutput.InternalServerExceptionMember
  | InvokeHarnessStreamOutput.MessageStartMember
  | InvokeHarnessStreamOutput.MessageStopMember
  | InvokeHarnessStreamOutput.MetadataMember
  | InvokeHarnessStreamOutput.RuntimeClientErrorMember
  | InvokeHarnessStreamOutput.ValidationExceptionMember
  | InvokeHarnessStreamOutput.$UnknownMember;

/**
 * @public
 */
export namespace InvokeHarnessStreamOutput {
  /**
   * Indicates the start of a new message from the agent.
   *
   * @public
   */
  export interface MessageStartMember {
    messageStart: HarnessMessageStartEvent;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    messageStop?: never;
    metadata?: never;
    internalServerException?: never;
    validationException?: never;
    runtimeClientError?: never;
    hookEvent?: never;
    $unknown?: never;
  }

  /**
   * Indicates the start of a new content block.
   *
   * @public
   */
  export interface ContentBlockStartMember {
    messageStart?: never;
    contentBlockStart: HarnessContentBlockStartEvent;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    messageStop?: never;
    metadata?: never;
    internalServerException?: never;
    validationException?: never;
    runtimeClientError?: never;
    hookEvent?: never;
    $unknown?: never;
  }

  /**
   * A delta update to the current content block.
   *
   * @public
   */
  export interface ContentBlockDeltaMember {
    messageStart?: never;
    contentBlockStart?: never;
    contentBlockDelta: HarnessContentBlockDeltaEvent;
    contentBlockStop?: never;
    messageStop?: never;
    metadata?: never;
    internalServerException?: never;
    validationException?: never;
    runtimeClientError?: never;
    hookEvent?: never;
    $unknown?: never;
  }

  /**
   * Indicates the end of the current content block.
   *
   * @public
   */
  export interface ContentBlockStopMember {
    messageStart?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop: HarnessContentBlockStopEvent;
    messageStop?: never;
    metadata?: never;
    internalServerException?: never;
    validationException?: never;
    runtimeClientError?: never;
    hookEvent?: never;
    $unknown?: never;
  }

  /**
   * Indicates the end of the current message.
   *
   * @public
   */
  export interface MessageStopMember {
    messageStart?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    messageStop: HarnessMessageStopEvent;
    metadata?: never;
    internalServerException?: never;
    validationException?: never;
    runtimeClientError?: never;
    hookEvent?: never;
    $unknown?: never;
  }

  /**
   * Token usage and latency metrics for the invocation.
   *
   * @public
   */
  export interface MetadataMember {
    messageStart?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    messageStop?: never;
    metadata: HarnessMetadataEvent;
    internalServerException?: never;
    validationException?: never;
    runtimeClientError?: never;
    hookEvent?: never;
    $unknown?: never;
  }

  /**
   * The exception that occurs when the service encounters an unexpected internal error. This is a temporary condition that will resolve
   * itself with retries. We recommend implementing exponential backoff retry logic in your application.
   *
   * @public
   */
  export interface InternalServerExceptionMember {
    messageStart?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    messageStop?: never;
    metadata?: never;
    internalServerException: InternalServerException;
    validationException?: never;
    runtimeClientError?: never;
    hookEvent?: never;
    $unknown?: never;
  }

  /**
   * The exception that occurs when the input fails to satisfy the constraints specified by the service. Check the error message for details
   * about which input parameter is invalid and correct your request.
   *
   * @public
   */
  export interface ValidationExceptionMember {
    messageStart?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    messageStop?: never;
    metadata?: never;
    internalServerException?: never;
    validationException: ValidationException;
    runtimeClientError?: never;
    hookEvent?: never;
    $unknown?: never;
  }

  /**
   * An error returned by the runtime container during agent execution.
   *
   * @public
   */
  export interface RuntimeClientErrorMember {
    messageStart?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    messageStop?: never;
    metadata?: never;
    internalServerException?: never;
    validationException?: never;
    runtimeClientError: RuntimeClientError;
    hookEvent?: never;
    $unknown?: never;
  }

  /**
   * A lifecycle hook event emitted when a configured hook runs.
   *
   * @public
   */
  export interface HookEventMember {
    messageStart?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    messageStop?: never;
    metadata?: never;
    internalServerException?: never;
    validationException?: never;
    runtimeClientError?: never;
    hookEvent: HarnessHookEvent;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    messageStart?: never;
    contentBlockStart?: never;
    contentBlockDelta?: never;
    contentBlockStop?: never;
    messageStop?: never;
    metadata?: never;
    internalServerException?: never;
    validationException?: never;
    runtimeClientError?: never;
    hookEvent?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    messageStart: (value: HarnessMessageStartEvent) => T;
    contentBlockStart: (value: HarnessContentBlockStartEvent) => T;
    contentBlockDelta: (value: HarnessContentBlockDeltaEvent) => T;
    contentBlockStop: (value: HarnessContentBlockStopEvent) => T;
    messageStop: (value: HarnessMessageStopEvent) => T;
    metadata: (value: HarnessMetadataEvent) => T;
    internalServerException: (value: InternalServerException) => T;
    validationException: (value: ValidationException) => T;
    runtimeClientError: (value: RuntimeClientError) => T;
    hookEvent: (value: HarnessHookEvent) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface InvokeHarnessResponse {
  /**
   * The streaming output from the harness invocation.
   *
   * @public
   */
  stream: AsyncIterable<InvokeHarnessStreamOutput> | undefined;
}

/**
 * The domains to include in or exclude from the results. A root domain also matches its subdomains. For example, `example.com` also
 * matches `docs.example.com`.
 *
 * @public
 */
export interface DomainFilter {
  /**
   * The domains to return results from. Results from other domains are not returned.
   *
   * @public
   */
  include?: string[] | undefined;

  /**
   * The domains to never return results from.
   *
   * @public
   */
  exclude?: string[] | undefined;
}

/**
 * A publication time range for the results. Both bounds are optional, and both are inclusive. If `publishedAfter` is later than
 * `publishedBefore`, the request fails with a `ValidationException`.
 *
 * @public
 */
export interface PublishedDateFilter {
  /**
   * The earliest publication time of the results, inclusive.
   *
   * @public
   */
  publishedAfter?: Date | undefined;

  /**
   * The latest publication time of the results, inclusive. A date without a time, such as one passed to the Amazon Web Services CLI, means
   * midnight UTC. To include a whole day, use the last second of that day, for example `2026-01-31T23:59:59Z`.
   *
   * @public
   */
  publishedBefore?: Date | undefined;
}

/**
 * The filters to apply to a web search.
 *
 * @public
 */
export interface WebSearchFilters {
  /**
   * The domains to include in or exclude from the results.
   *
   * @public
   */
  domainFilter?: DomainFilter | undefined;

  /**
   * The publication time range of the results.
   *
   * @public
   */
  publishedDateFilter?: PublishedDateFilter | undefined;
}

/**
 * The geographic location to use for the web search.
 *
 * @public
 */
export interface WebSearchUserLocation {
  /**
   * The two-letter ISO 3166-1 alpha-2 country code. The code is case-insensitive.
   *
   * @public
   */
  country?: string | undefined;
}

/**
 * Request for the `InvokeWebSearch` operation.
 *
 * @public
 */
export interface InvokeWebSearchInput {
  /**
   * The identifier of the web search tool to invoke. The Amazon Web Services-managed web search tool is `web-search.v1`.
   *
   * @public
   */
  webSearchId: string | undefined;

  /**
   * The text to search for.
   *
   * @public
   */
  searchQuery: string | undefined;

  /**
   * The maximum number of results to return. Defaults to 25.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The filters to apply to the search results.
   *
   * @public
   */
  filters?: WebSearchFilters | undefined;

  /**
   * `userLocation` may allow for Web Search results to be refined for that location. This is done by supplying a `country`. The field is
   * optional.
   *
   * The value is checked against assigned ISO 3166-1 alpha-2 codes, so unassigned and user-assigned codes such as `UK` and `XK`, empty or
   * whitespace-only values are rejected. An omitted value is treated as absent. Without location, as a fallback Web Search may use your
   * query to localize results or default to `en_US`.
   *
   * @public
   */
  userLocation?: WebSearchUserLocation | undefined;
}

/**
 * A web search result.
 *
 * @public
 */
export interface WebSearchResult {
  /**
   * The title of the page.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The URL of the page.
   *
   * @public
   */
  url?: string | undefined;

  /**
   * A text extract from the page.
   *
   * @public
   */
  text: string | undefined;

  /**
   * The time the page was published. This field is absent when the publication time is not known.
   *
   * @public
   */
  publishedAt?: Date | undefined;
}

/**
 * Response for the `InvokeWebSearch` operation.
 *
 * @public
 */
export interface InvokeWebSearchOutput {
  /**
   * The search results, in ranked order.
   *
   * @public
   */
  results: WebSearchResult[] | undefined;
}

/**
 * Specifies the record expiry (long-term memory time-to-live) applied to the records in a batch request. Provide exactly one of
 * `recordExpiryDurationDays` or `action`. Set `recordExpiryDurationDays` to configure or update the expiry, or set `action` to `REMOVE`
 * to remove a previously configured expiry.
 *
 * @public
 */
export type RecordExpirySpecification =
  | RecordExpirySpecification.ActionMember
  | RecordExpirySpecification.RecordExpiryDurationDaysMember
  | RecordExpirySpecification.$UnknownMember;

/**
 * @public
 */
export namespace RecordExpirySpecification {
  /**
   * The duration, in days, after which the records in this request expire. The minimum is 31 days.
   *
   * @public
   */
  export interface RecordExpiryDurationDaysMember {
    recordExpiryDurationDays: number;
    action?: never;
    $unknown?: never;
  }

  /**
   * The action to apply to the existing record expiry configuration. Set to `REMOVE` to remove a previously configured expiry so that the
   * records no longer expire. This value does not apply when creating records.
   *
   * @public
   */
  export interface ActionMember {
    recordExpiryDurationDays?: never;
    action: RecordExpiryAction;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    recordExpiryDurationDays?: never;
    action?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    recordExpiryDurationDays: (value: number) => T;
    action: (value: RecordExpiryAction) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Contains the content of a memory record.
 *
 * @public
 */
export type MemoryContent =
  | MemoryContent.TextMember
  | MemoryContent.$UnknownMember;

/**
 * @public
 */
export namespace MemoryContent {
  /**
   * The text content of the memory record.
   *
   * @public
   */
  export interface TextMember {
    text: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    text?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    text: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The value of a memory record metadata entry.
 *
 * @public
 */
export type MemoryRecordMetadataValue =
  | MemoryRecordMetadataValue.DateTimeValueMember
  | MemoryRecordMetadataValue.NumberValueMember
  | MemoryRecordMetadataValue.StringListValueMember
  | MemoryRecordMetadataValue.StringValueMember
  | MemoryRecordMetadataValue.$UnknownMember;

/**
 * @public
 */
export namespace MemoryRecordMetadataValue {
  /**
   * A string value.
   *
   * @public
   */
  export interface StringValueMember {
    stringValue: string;
    stringListValue?: never;
    numberValue?: never;
    dateTimeValue?: never;
    $unknown?: never;
  }

  /**
   * A list of string values.
   *
   * @public
   */
  export interface StringListValueMember {
    stringValue?: never;
    stringListValue: string[];
    numberValue?: never;
    dateTimeValue?: never;
    $unknown?: never;
  }

  /**
   * A numeric value.
   *
   * @public
   */
  export interface NumberValueMember {
    stringValue?: never;
    stringListValue?: never;
    numberValue: number;
    dateTimeValue?: never;
    $unknown?: never;
  }

  /**
   * A timestamp value in ISO 8601 UTC format.
   *
   * @public
   */
  export interface DateTimeValueMember {
    stringValue?: never;
    stringListValue?: never;
    numberValue?: never;
    dateTimeValue: Date;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    stringValue?: never;
    stringListValue?: never;
    numberValue?: never;
    dateTimeValue?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    stringValue: (value: string) => T;
    stringListValue: (value: string[]) => T;
    numberValue: (value: number) => T;
    dateTimeValue: (value: Date) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Input structure to create a new memory record.
 *
 * @public
 */
export interface MemoryRecordCreateInput {
  /**
   * A client-provided identifier for tracking this specific record creation request.
   *
   * @public
   */
  requestIdentifier: string | undefined;

  /**
   * A list of namespace identifiers that categorize or group the memory record.
   *
   * @public
   */
  namespaces: string[] | undefined;

  /**
   * The content to be stored within the memory record.
   *
   * @public
   */
  content: MemoryContent | undefined;

  /**
   * Time at which the memory record was created.
   *
   * @public
   */
  timestamp: Date | undefined;

  /**
   * The ID of the memory strategy that defines how this memory record is grouped.
   *
   * @public
   */
  memoryStrategyId?: string | undefined;

  /**
   * Metadata key-value pairs to be stored with the memory record.
   *
   * @public
   */
  metadata?: Record<string, MemoryRecordMetadataValue> | undefined;
}

/**
 * @public
 */
export interface BatchCreateMemoryRecordsInput {
  /**
   * The unique ID of the memory resource where records will be created.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * A list of memory record creation inputs to be processed in the batch operation.
   *
   * @public
   */
  records: MemoryRecordCreateInput[] | undefined;

  /**
   * A unique, case-sensitive identifier to ensure idempotent processing of the batch request.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The record expiry (long-term memory time-to-live) applied to every record created by this request. Set `recordExpiryDurationDays` to
   * the number of days after which the records expire. Only the expiry provided here is applied; the records' strategy association has no
   * effect on their expiry. If you do not provide this value, the records do not expire. The `REMOVE` action does not apply when creating
   * records.
   *
   * @public
   */
  recordExpirySpecification?: RecordExpirySpecification | undefined;
}

/**
 * Output information returned after processing a memory record operation.
 *
 * @public
 */
export interface MemoryRecordOutput {
  /**
   * The unique ID associated to the memory record.
   *
   * @public
   */
  memoryRecordId: string | undefined;

  /**
   * The status of the memory record operation (e.g., SUCCEEDED, FAILED).
   *
   * @public
   */
  status: MemoryRecordStatus | undefined;

  /**
   * The client-provided identifier that was used to track this record operation.
   *
   * @public
   */
  requestIdentifier?: string | undefined;

  /**
   * The error code returned when the memory record operation fails.
   *
   * @public
   */
  errorCode?: number | undefined;

  /**
   * A human-readable error message describing why the memory record operation failed.
   *
   * @public
   */
  errorMessage?: string | undefined;
}

/**
 * @public
 */
export interface BatchCreateMemoryRecordsOutput {
  /**
   * A list of memory records that were successfully created during the batch operation.
   *
   * @public
   */
  successfulRecords: MemoryRecordOutput[] | undefined;

  /**
   * A list of memory records that failed to be created, including error details for each failure.
   *
   * @public
   */
  failedRecords: MemoryRecordOutput[] | undefined;
}

/**
 * Input structure to delete an existing memory record.
 *
 * @public
 */
export interface MemoryRecordDeleteInput {
  /**
   * The unique ID of the memory record to be deleted.
   *
   * @public
   */
  memoryRecordId: string | undefined;

  /**
   * The namespace of the memory record being deleted. This value is used for IAM condition key authorization.
   *
   * @public
   */
  namespace?: string | undefined;
}

/**
 * @public
 */
export interface BatchDeleteMemoryRecordsInput {
  /**
   * The unique ID of the memory resource where records will be deleted.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * A list of memory record deletion inputs to be processed in the batch operation.
   *
   * @public
   */
  records: MemoryRecordDeleteInput[] | undefined;
}

/**
 * @public
 */
export interface BatchDeleteMemoryRecordsOutput {
  /**
   * A list of memory records that were successfully deleted during the batch operation.
   *
   * @public
   */
  successfulRecords: MemoryRecordOutput[] | undefined;

  /**
   * A list of memory records that failed to be deleted, including error details for each failure.
   *
   * @public
   */
  failedRecords: MemoryRecordOutput[] | undefined;
}

/**
 * Input structure to update an existing memory record.
 *
 * @public
 */
export interface MemoryRecordUpdateInput {
  /**
   * The unique ID of the memory record to be updated.
   *
   * @public
   */
  memoryRecordId: string | undefined;

  /**
   * Time at which the memory record was updated
   *
   * @public
   */
  timestamp: Date | undefined;

  /**
   * The content to be stored within the memory record.
   *
   * @public
   */
  content?: MemoryContent | undefined;

  /**
   * The updated list of namespace identifiers for categorizing the memory record.
   *
   * @public
   */
  namespaces?: string[] | undefined;

  /**
   * The namespaces of the source memory record being updated. This value is used for IAM condition key authorization.
   *
   * @public
   */
  sourceNamespaces?: string[] | undefined;

  /**
   * The updated ID of the memory strategy that defines how this memory record is grouped.
   *
   * @public
   */
  memoryStrategyId?: string | undefined;

  /**
   * Metadata key-value pairs to be stored with the memory record.
   *
   * @public
   */
  metadata?: Record<string, MemoryRecordMetadataValue> | undefined;
}

/**
 * @public
 */
export interface BatchUpdateMemoryRecordsInput {
  /**
   * The unique ID of the memory resource where records will be updated.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * A list of memory record update inputs to be processed in the batch operation.
   *
   * @public
   */
  records: MemoryRecordUpdateInput[] | undefined;

  /**
   * The record expiry (long-term memory time-to-live) applied to every record updated by this request. Set `recordExpiryDurationDays` to
   * configure or overwrite the number of days after which the records expire, or set `action` to `REMOVE` to clear a previously configured
   * expiry so that the records no longer expire.
   *
   * When you do not provide this value, the service determines each record's expiry from its current state:
   *
   * - If the record already has an expiry configured, the service resets and reapplies the expiry based on the last applied
   *   `recordExpiryDurationDays`.
   * - If the record does not have an expiry configured, no expiry is applied and the record remains non-expiring. This is the outcome
   *   regardless of whether the record's strategy configures an expiry.
   *
   * Providing an explicit `recordExpiryDurationDays` always takes precedence: it overwrites an existing expiry, or sets one on a record
   * that previously had none.
   *
   * @public
   */
  recordExpirySpecification?: RecordExpirySpecification | undefined;
}

/**
 * @public
 */
export interface BatchUpdateMemoryRecordsOutput {
  /**
   * A list of memory records that were successfully updated during the batch operation.
   *
   * @public
   */
  successfulRecords: MemoryRecordOutput[] | undefined;

  /**
   * A list of memory records that failed to be updated, including error details for each failure.
   *
   * @public
   */
  failedRecords: MemoryRecordOutput[] | undefined;
}

/**
 * Contains information about a branch in an AgentCore Memory resource. Branches allow for organizing events into different conversation
 * threads or paths.
 *
 * @public
 */
export interface Branch {
  /**
   * The identifier of the root event for this branch.
   *
   * @public
   */
  rootEventId?: string | undefined;

  /**
   * The name of the branch.
   *
   * @public
   */
  name: string | undefined;
}

/**
 * The configuration for extraction behavior. Use this structure to specify namespace variable keys and their values for namespace
 * substitution during long-term memory extraction.
 *
 * @public
 */
export interface ExtractionConfig {
  /**
   * A map of `namespaceKeys` to their values. The service substitutes these values into `namespaceTemplates` during long-term memory
   * extraction to control namespace hierarchy.
   *
   * @public
   */
  namespaceVariables?: Record<string, string> | undefined;
}

/**
 * Value associated with the `eventMetadata` key.
 *
 * @public
 */
export type MetadataValue =
  | MetadataValue.StringValueMember
  | MetadataValue.$UnknownMember;

/**
 * @public
 */
export namespace MetadataValue {
  /**
   * Value associated with the `eventMetadata` key.
   *
   * @public
   */
  export interface StringValueMember {
    stringValue: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    stringValue?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    stringValue: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Contains the content of a memory item.
 *
 * @public
 */
export type Content =
  | Content.TextMember
  | Content.$UnknownMember;

/**
 * @public
 */
export namespace Content {
  /**
   * The text content of the memory item.
   *
   * @public
   */
  export interface TextMember {
    text: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    text?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    text: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Contains conversational content for an event payload.
 *
 * @public
 */
export interface Conversational {
  /**
   * The content of the conversation message.
   *
   * @public
   */
  content: Content | undefined;

  /**
   * The role of the participant in the conversation (for example, "user" or "assistant").
   *
   * @public
   */
  role: Role | undefined;
}

/**
 * Contains non-conversational, JSON-formatted content for an event payload. JSON payloads are extracted into long-term memory.
 *
 * @public
 */
export interface MemoryJsonData {
  /**
   * The JSON content of the payload. Accepts any JSON value, including objects, arrays, strings, numbers, booleans, and null. The maximum
   * size is 100 KB.
   *
   * @public
   */
  content: __DocumentType | undefined;
}

/**
 * Contains the payload content for an event.
 *
 * @public
 */
export type PayloadType =
  | PayloadType.BlobMember
  | PayloadType.ConversationalMember
  | PayloadType.JsonMember
  | PayloadType.$UnknownMember;

/**
 * @public
 */
export namespace PayloadType {
  /**
   * The conversational content of the payload.
   *
   * @public
   */
  export interface ConversationalMember {
    conversational: Conversational;
    blob?: never;
    json?: never;
    $unknown?: never;
  }

  /**
   * The binary content of the payload.
   *
   * @public
   */
  export interface BlobMember {
    conversational?: never;
    blob: __DocumentType;
    json?: never;
    $unknown?: never;
  }

  /**
   * The JSON content of the payload. Use this type to store non-conversational, JSON-formatted data, such as behavioral events, activity
   * logs, or system events.
   *
   * @public
   */
  export interface JsonMember {
    conversational?: never;
    blob?: never;
    json: MemoryJsonData;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    conversational?: never;
    blob?: never;
    json?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    conversational: (value: Conversational) => T;
    blob: (value: __DocumentType) => T;
    json: (value: MemoryJsonData) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateEventInput {
  /**
   * The identifier of the AgentCore Memory resource in which to create the event.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The identifier of the actor associated with this event. An actor represents an entity that participates in sessions and generates
   * events.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The identifier of the session in which this event occurs. A session represents a sequence of related events.
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * The timestamp when the event occurred. If not specified, the current time is used.
   *
   * @public
   */
  eventTimestamp: Date | undefined;

  /**
   * The content payload of the event. This can include conversational data, JSON data, or binary content.
   *
   * @public
   */
  payload: PayloadType[] | undefined;

  /**
   * The branch information for this event. Branches allow for organizing events into different conversation threads or paths.
   *
   * @public
   */
  branch?: Branch | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous
   * request, AgentCore ignores the request, but does not return an error.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The key-value metadata to attach to the event.
   *
   * @public
   */
  metadata?: Record<string, MetadataValue> | undefined;

  /**
   * Controls long-term memory extraction for this event. When set to `SKIP`, the event is stored in short-term memory but is excluded from
   * long-term memory extraction. If not specified, the event is processed for extraction as usual.
   *
   * @public
   */
  extractionMode?: ExtractionMode | undefined;

  /**
   * The extraction configuration for long-term memory records. Use this parameter to specify namespace variable keys and their values for
   * namespace substitution during extraction.
   *
   * @public
   */
  extractionConfig?: ExtractionConfig | undefined;
}

/**
 * Contains information about an event in an AgentCore Memory resource.
 *
 * @public
 */
export interface Event {
  /**
   * The identifier of the AgentCore Memory resource containing the event.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The identifier of the actor associated with the event.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The identifier of the session containing the event.
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * The unique identifier of the event.
   *
   * @public
   */
  eventId: string | undefined;

  /**
   * The timestamp when the event occurred.
   *
   * @public
   */
  eventTimestamp: Date | undefined;

  /**
   * The content payload of the event.
   *
   * @public
   */
  payload: PayloadType[] | undefined;

  /**
   * The branch information for the event.
   *
   * @public
   */
  branch?: Branch | undefined;

  /**
   * Metadata associated with an event.
   *
   * @public
   */
  metadata?: Record<string, MetadataValue> | undefined;
}

/**
 * @public
 */
export interface CreateEventOutput {
  /**
   * The event that was created.
   *
   * @public
   */
  event: Event | undefined;
}

/**
 * @public
 */
export interface DeleteEventInput {
  /**
   * The identifier of the AgentCore Memory resource from which to delete the event.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The identifier of the session containing the event to delete.
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * The identifier of the event to delete.
   *
   * @public
   */
  eventId: string | undefined;

  /**
   * The identifier of the actor associated with the event to delete.
   *
   * @public
   */
  actorId: string | undefined;
}

/**
 * @public
 */
export interface DeleteEventOutput {
  /**
   * The identifier of the event that was deleted.
   *
   * @public
   */
  eventId: string | undefined;
}

/**
 * @public
 */
export interface DeleteMemoryRecordInput {
  /**
   * The identifier of the AgentCore Memory resource from which to delete the memory record.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The identifier of the memory record to delete.
   *
   * @public
   */
  memoryRecordId: string | undefined;

  /**
   * The namespace of the memory record to delete. This value is used for IAM condition key authorization.
   *
   * @public
   */
  namespace?: string | undefined;
}

/**
 * @public
 */
export interface DeleteMemoryRecordOutput {
  /**
   * The identifier of the memory record that was deleted.
   *
   * @public
   */
  memoryRecordId: string | undefined;
}

/**
 * @public
 */
export interface GetEventInput {
  /**
   * The identifier of the AgentCore Memory resource containing the event.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The identifier of the session containing the event.
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * The identifier of the actor associated with the event.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The identifier of the event to retrieve.
   *
   * @public
   */
  eventId: string | undefined;
}

/**
 * @public
 */
export interface GetEventOutput {
  /**
   * The requested event information.
   *
   * @public
   */
  event: Event | undefined;
}

/**
 * @public
 */
export interface GetMemoryRecordInput {
  /**
   * The identifier of the AgentCore Memory resource containing the memory record.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The identifier of the memory record to retrieve.
   *
   * @public
   */
  memoryRecordId: string | undefined;

  /**
   * The namespace of the memory record to retrieve. This value is used for IAM condition key authorization.
   *
   * @public
   */
  namespace?: string | undefined;
}

/**
 * Contains information about a memory record in an AgentCore Memory resource.
 *
 * @public
 */
export interface MemoryRecord {
  /**
   * The unique identifier of the memory record.
   *
   * @public
   */
  memoryRecordId: string | undefined;

  /**
   * The content of the memory record.
   *
   * @public
   */
  content: MemoryContent | undefined;

  /**
   * The identifier of the memory strategy associated with this record.
   *
   * @public
   */
  memoryStrategyId: string | undefined;

  /**
   * The namespaces associated with this memory record. Namespaces help organize and categorize memory records.
   *
   * @public
   */
  namespaces: string[] | undefined;

  /**
   * The timestamp when the memory record was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp based on which the memory record was ingested. This reflects the time of the source content that the record was derived
   * from, which can differ from `createdAt`, the time the record itself was written.
   *
   * @public
   */
  timestamp?: Date | undefined;

  /**
   * A map of metadata key-value pairs associated with a memory record.
   *
   * @public
   */
  metadata?: Record<string, MemoryRecordMetadataValue> | undefined;

  /**
   * The timestamp at which the memory record expires and becomes eligible for deletion. This value is set when a record expiry (long-term
   * memory time-to-live) applies to the record, either from the strategy the record belongs to or from a record expiry provided on the
   * batch request that created or updated it. If the record has no expiry configured, this value is not present and the record does not
   * expire.
   *
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetMemoryRecordOutput {
  /**
   * The requested memory record.
   *
   * @public
   */
  memoryRecord: MemoryRecord | undefined;
}

/**
 * A single content payload item to ingest. A payload item contains either conversational or JSON content.
 *
 * @public
 */
export type IngestPayloadType =
  | IngestPayloadType.ConversationalMember
  | IngestPayloadType.JsonMember
  | IngestPayloadType.$UnknownMember;

/**
 * @public
 */
export namespace IngestPayloadType {
  /**
   * The conversational content for this payload item.
   *
   * @public
   */
  export interface ConversationalMember {
    conversational: Conversational;
    json?: never;
    $unknown?: never;
  }

  /**
   * The JSON content for this payload item.
   *
   * @public
   */
  export interface JsonMember {
    conversational?: never;
    json: MemoryJsonData;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    conversational?: never;
    json?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    conversational: (value: Conversational) => T;
    json: (value: MemoryJsonData) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The content included directly in the request as one or more payload items.
 *
 * @public
 */
export interface InlineMemoryContent {
  /**
   * The list of content payload items to ingest.
   *
   * @public
   */
  payload: IngestPayloadType[] | undefined;
}

/**
 * The source of the content to ingest. Only inline content is supported.
 *
 * @public
 */
export type ContentSource =
  | ContentSource.InlineMember
  | ContentSource.$UnknownMember;

/**
 * @public
 */
export namespace ContentSource {
  /**
   * The content included directly in the request.
   *
   * @public
   */
  export interface InlineMember {
    inline: InlineMemoryContent;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    inline?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    inline: (value: InlineMemoryContent) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface IngestDataInput {
  /**
   * The identifier of the AgentCore Memory resource to ingest content into.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The content to ingest. Only inline content is supported.
   *
   * @public
   */
  source: ContentSource | undefined;

  /**
   * The timestamp of when the content occurred.
   *
   * @public
   */
  contentTimestamp: Date | undefined;

  /**
   * The identifier of the actor associated with this content. An actor represents an entity that participates in sessions and generates
   * content.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The identifier of the session that the content belongs to. If not provided, a session identifier is generated and returned in the
   * response.
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * The extraction configuration for long-term memory records. Use this parameter to specify namespace variable keys and their values for
   * namespace substitution during extraction.
   *
   * @public
   */
  extractionConfig?: ExtractionConfig | undefined;

  /**
   * The key-value metadata to attach to the content.
   *
   * @public
   */
  metadata?: Record<string, MetadataValue> | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous
   * request, AgentCore ignores the request, but does not return an error.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface IngestDataOutput {
  /**
   * The identifier of the session that the service ingested the content into. This value echoes the session identifier from the request, or
   * the identifier that the service generated when you did not provide one.
   *
   * @public
   */
  sessionId: string | undefined;
}

/**
 * @public
 */
export interface ListActorsInput {
  /**
   * The identifier of the AgentCore Memory resource for which to list actors.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The maximum number of results to return in a single call. The default value is 20.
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
export interface ListActorsOutput {
  /**
   * The list of actor summaries.
   *
   * @public
   */
  actorSummaries: ActorSummary[] | undefined;

  /**
   * The token to use in a subsequent request to get the next set of results. This value is null when there are no more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Contains filter criteria for branches when listing events.
 *
 * @public
 */
export interface BranchFilter {
  /**
   * The name of the branch to filter by.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Specifies whether to include parent branches in the results. Set to true to include parent branches, or false to exclude them.
   *
   * @public
   */
  includeParentBranches?: boolean | undefined;
}

/**
 * Left expression of the event metadata filter.
 *
 * @public
 */
export type LeftExpression =
  | LeftExpression.MetadataKeyMember
  | LeftExpression.$UnknownMember;

/**
 * @public
 */
export namespace LeftExpression {
  /**
   * Key associated with the metadata in an event.
   *
   * @public
   */
  export interface MetadataKeyMember {
    metadataKey: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    metadataKey?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    metadataKey: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Right expression of the `eventMetadata`filter.
 *
 * @public
 */
export type RightExpression =
  | RightExpression.MetadataValueMember
  | RightExpression.$UnknownMember;

/**
 * @public
 */
export namespace RightExpression {
  /**
   * Value associated with the key in `eventMetadata`.
   *
   * @public
   */
  export interface MetadataValueMember {
    metadataValue: MetadataValue;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    metadataValue?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    metadataValue: (value: MetadataValue) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Filter expression for retrieving events based on metadata associated with an event.
 *
 * @public
 */
export interface EventMetadataFilterExpression {
  /**
   * Left operand of the event metadata filter expression.
   *
   * @public
   */
  left: LeftExpression | undefined;

  /**
   * Operator applied to the event metadata filter expression.
   *
   * @public
   */
  operator: OperatorType | undefined;

  /**
   * Right operand of the event metadata filter expression.
   *
   * @public
   */
  right?: RightExpression | undefined;
}

/**
 * Contains filter criteria for listing events.
 *
 * @public
 */
export interface FilterInput {
  /**
   * The branch filter criteria to apply when listing events.
   *
   * @public
   */
  branch?: BranchFilter | undefined;

  /**
   * Event metadata filter criteria to apply when retrieving events.
   *
   * @public
   */
  eventMetadata?: EventMetadataFilterExpression[] | undefined;
}

/**
 * @public
 */
export interface ListEventsInput {
  /**
   * The identifier of the AgentCore Memory resource for which to list events.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The identifier of the session for which to list events.
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * The identifier of the actor for which to list events.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * Specifies whether to include event payloads in the response. Set to true to include payloads, or false to exclude them.
   *
   * @public
   */
  includePayloads?: boolean | undefined;

  /**
   * Filter criteria to apply when listing events.
   *
   * @public
   */
  filter?: FilterInput | undefined;

  /**
   * The maximum number of results to return in a single call. The default value is 20.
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
   * The list of events that match the specified criteria.
   *
   * @public
   */
  events: Event[] | undefined;

  /**
   * The token to use in a subsequent request to get the next set of results. This value is null when there are no more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Filters for querying memory extraction jobs based on various criteria.
 *
 * @public
 */
export interface ExtractionJobFilterInput {
  /**
   * The memory strategy identifier to filter extraction jobs by. If specified, only extraction jobs with this strategy ID are returned.
   *
   * @public
   */
  strategyId?: string | undefined;

  /**
   * The unique identifier of the session. If specified, only extraction jobs with this session ID are returned.
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * The identifier of the actor. If specified, only extraction jobs with this actor ID are returned.
   *
   * @public
   */
  actorId?: string | undefined;

  /**
   * The status of the extraction job. If specified, only extraction jobs with this status are returned.
   *
   * @public
   */
  status?: ExtractionJobStatus | undefined;
}

/**
 * @public
 */
export interface ListMemoryExtractionJobsInput {
  /**
   * The unique identifier of the memory to list extraction jobs for.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The maximum number of results to return in a single call. The default value is 20.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Filter criteria to apply when listing extraction jobs.
   *
   * @public
   */
  filter?: ExtractionJobFilterInput | undefined;

  /**
   * The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of
   * results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Metadata information associated with this message.
 *
 * @public
 */
export interface MessageMetadata {
  /**
   * The identifier of the event associated with this message.
   *
   * @public
   */
  eventId: string | undefined;

  /**
   * The position of this message within that event’s ordered list of messages.
   *
   * @public
   */
  messageIndex: number | undefined;
}

/**
 * The list of messages that compose this extraction job.
 *
 * @public
 */
export type ExtractionJobMessages =
  | ExtractionJobMessages.MessagesListMember
  | ExtractionJobMessages.$UnknownMember;

/**
 * @public
 */
export namespace ExtractionJobMessages {
  /**
   * The list of messages that compose this extraction job.
   *
   * @public
   */
  export interface MessagesListMember {
    messagesList: MessageMetadata[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    messagesList?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    messagesList: (value: MessageMetadata[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Metadata information associated with this extraction job.
 *
 * @public
 */
export interface ExtractionJobMetadata {
  /**
   * The unique identifier for the extraction job.
   *
   * @public
   */
  jobID: string | undefined;

  /**
   * The messages associated with the extraction job.
   *
   * @public
   */
  messages: ExtractionJobMessages | undefined;

  /**
   * The current status of the extraction job.
   *
   * @public
   */
  status?: ExtractionJobStatus | undefined;

  /**
   * The cause of failure, if the job did not complete successfully.
   *
   * @public
   */
  failureReason?: string | undefined;

  /**
   * The identifier of the memory strategy for this extraction job.
   *
   * @public
   */
  strategyId?: string | undefined;

  /**
   * The identifier of the session for this extraction job.
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * The identifier of the actor for this extraction job.
   *
   * @public
   */
  actorId?: string | undefined;
}

/**
 * @public
 */
export interface ListMemoryExtractionJobsOutput {
  /**
   * List of extraction job metadata matching the specified criteria.
   *
   * @public
   */
  jobs: ExtractionJobMetadata[] | undefined;

  /**
   * Token to retrieve the next page of results, if available.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The left-hand side of a memory record metadata filter expression.
 *
 * @public
 */
export type MemoryRecordLeftExpression =
  | MemoryRecordLeftExpression.MetadataKeyMember
  | MemoryRecordLeftExpression.$UnknownMember;

/**
 * @public
 */
export namespace MemoryRecordLeftExpression {
  /**
   * The metadata key to filter on.
   *
   * @public
   */
  export interface MetadataKeyMember {
    metadataKey: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    metadataKey?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    metadataKey: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The right-hand side of a memory record metadata filter expression.
 *
 * @public
 */
export type MemoryRecordRightExpression =
  | MemoryRecordRightExpression.MetadataValueMember
  | MemoryRecordRightExpression.$UnknownMember;

/**
 * @public
 */
export namespace MemoryRecordRightExpression {
  /**
   * The metadata value to compare against.
   *
   * @public
   */
  export interface MetadataValueMember {
    metadataValue: MemoryRecordMetadataValue;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    metadataValue?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    metadataValue: (value: MemoryRecordMetadataValue) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Filters to apply to metadata associated with a memory. Specify the metadata key and value in the `left` and `right` fields and use the
 * `operator` field to define the relationship to match.
 *
 * @public
 */
export interface MemoryMetadataFilterExpression {
  /**
   * The metadata key to evaluate.
   *
   * @public
   */
  left: MemoryRecordLeftExpression | undefined;

  /**
   * The relationship between the metadata key and value to match when applying the metadata filter.
   *
   * @public
   */
  operator: MemoryRecordOperatorType | undefined;

  /**
   * The value to compare against. Required for all operators except EXISTS and NOT_EXISTS.
   *
   * @public
   */
  right?: MemoryRecordRightExpression | undefined;
}

/**
 * @public
 */
export interface ListMemoryRecordsInput {
  /**
   * The identifier of the AgentCore Memory resource for which to list memory records.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The exact namespace to filter memory records by. Returns all memory records that matches the provided namespace. Either `namespace` or
   * `namespacePath` is required.
   *
   * @public
   */
  namespace?: string | undefined;

  /**
   * Use namespacePath for hierarchical retrievals. Return all memory records where namespace falls under the same parent hierarchy. Either
   * `namespace` or `namespacePath` is required.
   *
   * @public
   */
  namespacePath?: string | undefined;

  /**
   * The memory strategy identifier to filter memory records by. If specified, only memory records with this strategy ID are returned.
   *
   * @public
   */
  memoryStrategyId?: string | undefined;

  /**
   * The maximum number of results to return in a single call. The default value is 20.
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

  /**
   * A list of metadata filter expressions to scope the returned memory records.
   *
   * @public
   */
  metadataFilters?: MemoryMetadataFilterExpression[] | undefined;
}

/**
 * Contains summary information about a memory record.
 *
 * @public
 */
export interface MemoryRecordSummary {
  /**
   * The unique identifier of the memory record.
   *
   * @public
   */
  memoryRecordId: string | undefined;

  /**
   * The content of the memory record.
   *
   * @public
   */
  content: MemoryContent | undefined;

  /**
   * The identifier of the memory strategy associated with this record.
   *
   * @public
   */
  memoryStrategyId: string | undefined;

  /**
   * The namespaces associated with this memory record.
   *
   * @public
   */
  namespaces: string[] | undefined;

  /**
   * The timestamp when the memory record was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The relevance score of the memory record when returned as part of a search result. Higher values indicate greater relevance to the
   * search query.
   *
   * @public
   */
  score?: number | undefined;

  /**
   * The timestamp based on which the memory record was ingested. This reflects the time of the source content that the record was derived
   * from, which can differ from `createdAt`, the time the record itself was written.
   *
   * @public
   */
  timestamp?: Date | undefined;

  /**
   * A map of metadata key-value pairs associated with a memory record.
   *
   * @public
   */
  metadata?: Record<string, MemoryRecordMetadataValue> | undefined;
}

/**
 * @public
 */
export interface ListMemoryRecordsOutput {
  /**
   * The list of memory record summaries that match the specified criteria.
   *
   * @public
   */
  memoryRecordSummaries: MemoryRecordSummary[] | undefined;

  /**
   * The token to use in a subsequent request to get the next set of results. This value is null when there are no more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Contains filter criteria for listing sessions.
 *
 * @public
 */
export interface SessionFilter {
  /**
   * The event filter condition to apply. Use this to filter sessions based on event presence.
   *
   * @public
   */
  eventFilter?: EventFilterCondition | undefined;
}

/**
 * @public
 */
export interface ListSessionsInput {
  /**
   * The identifier of the AgentCore Memory resource for which to list sessions.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The identifier of the actor for which to list sessions.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The maximum number of results to return in a single call. The default value is 20.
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

  /**
   * Filter criteria to apply when listing sessions.
   *
   * @public
   */
  filter?: SessionFilter | undefined;
}

/**
 * Contains summary information about a session in an AgentCore Memory resource.
 *
 * @public
 */
export interface SessionSummary {
  /**
   * The unique identifier of the session.
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * The identifier of the actor associated with the session.
   *
   * @public
   */
  actorId: string | undefined;

  /**
   * The timestamp when the session was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface ListSessionsOutput {
  /**
   * The list of session summaries that match the specified criteria.
   *
   * @public
   */
  sessionSummaries: SessionSummary[] | undefined;

  /**
   * The token to use in a subsequent request to get the next set of results. This value is null when there are no more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Contains search criteria for retrieving memory records.
 *
 * @public
 */
export interface SearchCriteria {
  /**
   * The search query to use for finding relevant memory records.
   *
   * @public
   */
  searchQuery: string | undefined;

  /**
   * The memory strategy identifier to filter memory records by.
   *
   * @public
   */
  memoryStrategyId?: string | undefined;

  /**
   * The maximum number of top-scoring memory records to return. This value is used for semantic search ranking.
   *
   * @public
   */
  topK?: number | undefined;

  /**
   * Filters to apply to metadata associated with a memory.
   *
   * @public
   */
  metadataFilters?: MemoryMetadataFilterExpression[] | undefined;
}

/**
 * @public
 */
export interface RetrieveMemoryRecordsInput {
  /**
   * The identifier of the AgentCore Memory resource from which to retrieve memory records.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * The exact namespace to filter memory records by. Searches for memory records that matches the provided namespace value. Either
   * `namespace` or `namespacePath` is required.
   *
   * @public
   */
  namespace?: string | undefined;

  /**
   * Use namespacePath for hierarchical retrievals. Return all memory records where namespace falls under the same parent hierarchy. Either
   * `namespace` or `namespacePath` is required.
   *
   * @public
   */
  namespacePath?: string | undefined;

  /**
   * The search criteria to use for finding relevant memory records. This includes the search query, memory strategy ID, and other search
   * parameters.
   *
   * @public
   */
  searchCriteria: SearchCriteria | undefined;

  /**
   * The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of
   * results.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of results to return in a single call. The default value is 20.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface RetrieveMemoryRecordsOutput {
  /**
   * The list of memory record summaries that match the search criteria, ordered by relevance.
   *
   * @public
   */
  memoryRecordSummaries: MemoryRecordSummary[] | undefined;

  /**
   * The token to use in a subsequent request to get the next set of results. This value is null when there are no more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Represents the metadata of a memory extraction job such as the message identifiers that compose this job.
 *
 * @public
 */
export interface ExtractionJob {
  /**
   * The unique identifier of the extraction job.
   *
   * @public
   */
  jobId: string | undefined;
}

/**
 * @public
 */
export interface StartMemoryExtractionJobInput {
  /**
   * The unique identifier of the memory for which to start extraction jobs.
   *
   * @public
   */
  memoryId: string | undefined;

  /**
   * Extraction job to start in this operation.
   *
   * @public
   */
  extractionJob: ExtractionJob | undefined;

  /**
   * A unique, case-sensitive identifier to ensure idempotent processing of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartMemoryExtractionJobOutput {
  /**
   * Extraction Job ID that was attempted to start.
   *
   * @public
   */
  jobId: string | undefined;
}

/**
 * Authentication method using JWT with key ID and subject claims.
 *
 * @public
 */
export interface LinkedAccountDeveloperJwt {
  /**
   * The key ID (kid) from the JWT header. Identifies which key was used to sign the JWT.
   *
   * @public
   */
  kid: string | undefined;

  /**
   * The subject (sub) claim from the JWT payload. Identifies the principal that is the subject of the JWT.
   *
   * @public
   */
  sub: string | undefined;
}

/**
 * Linked account using an email address.
 *
 * @public
 */
export interface LinkedAccountEmail {
  /**
   * The email address used for the linked account. Must be a valid email format.
   *
   * @public
   */
  emailAddress: string | undefined;
}

/**
 * OAuth2 authentication information for third-party providers.
 *
 * @public
 */
export interface OAuth2Authentication {
  /**
   * The subject (sub) claim from the OAuth2 provider. Uniquely identifies the user at the provider.
   *
   * @public
   */
  sub: string | undefined;

  /**
   * The email address from the OAuth2 provider.
   *
   * @public
   */
  emailAddress?: string | undefined;

  /**
   * The user's name from the OAuth2 provider.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The username from the OAuth2 provider.
   *
   * @public
   */
  username?: string | undefined;
}

/**
 * Authentication method using OAuth2 providers. Supports Google, Apple, X, Telegram, and GitHub providers.
 *
 * @public
 */
export type LinkedAccountOAuth2 =
  | LinkedAccountOAuth2.AppleMember
  | LinkedAccountOAuth2.GithubMember
  | LinkedAccountOAuth2.GoogleMember
  | LinkedAccountOAuth2.TelegramMember
  | LinkedAccountOAuth2.XMember
  | LinkedAccountOAuth2.$UnknownMember;

/**
 * @public
 */
export namespace LinkedAccountOAuth2 {
  /**
   * Google OAuth2 authentication.
   *
   * @public
   */
  export interface GoogleMember {
    google: OAuth2Authentication;
    apple?: never;
    x?: never;
    telegram?: never;
    github?: never;
    $unknown?: never;
  }

  /**
   * Apple OAuth2 authentication.
   *
   * @public
   */
  export interface AppleMember {
    google?: never;
    apple: OAuth2Authentication;
    x?: never;
    telegram?: never;
    github?: never;
    $unknown?: never;
  }

  /**
   * X (formerly Twitter) OAuth2 authentication.
   *
   * @public
   */
  export interface XMember {
    google?: never;
    apple?: never;
    x: OAuth2Authentication;
    telegram?: never;
    github?: never;
    $unknown?: never;
  }

  /**
   * Telegram OAuth2 authentication.
   *
   * @public
   */
  export interface TelegramMember {
    google?: never;
    apple?: never;
    x?: never;
    telegram: OAuth2Authentication;
    github?: never;
    $unknown?: never;
  }

  /**
   * GitHub OAuth2 authentication.
   *
   * @public
   */
  export interface GithubMember {
    google?: never;
    apple?: never;
    x?: never;
    telegram?: never;
    github: OAuth2Authentication;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    google?: never;
    apple?: never;
    x?: never;
    telegram?: never;
    github?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    google: (value: OAuth2Authentication) => T;
    apple: (value: OAuth2Authentication) => T;
    x: (value: OAuth2Authentication) => T;
    telegram: (value: OAuth2Authentication) => T;
    github: (value: OAuth2Authentication) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Linked account using a phone number in E.164 format.
 *
 * @public
 */
export interface LinkedAccountSms {
  /**
   * The phone number in E.164 format (e.g., +1234567890).
   *
   * @public
   */
  phoneNumber: string | undefined;
}

/**
 * Represents different linked accounts that can be linked to an embedded wallet. Supports email, SMS, JWT, and OAuth2 approaches.
 *
 * @public
 */
export type LinkedAccount =
  | LinkedAccount.DeveloperJwtMember
  | LinkedAccount.EmailMember
  | LinkedAccount.OAuth2Member
  | LinkedAccount.SmsMember
  | LinkedAccount.$UnknownMember;

/**
 * @public
 */
export namespace LinkedAccount {
  /**
   * Email-based linked account.
   *
   * @public
   */
  export interface EmailMember {
    email: LinkedAccountEmail;
    sms?: never;
    developerJwt?: never;
    oAuth2?: never;
    $unknown?: never;
  }

  /**
   * SMS-based linked account using phone number.
   *
   * @public
   */
  export interface SmsMember {
    email?: never;
    sms: LinkedAccountSms;
    developerJwt?: never;
    oAuth2?: never;
    $unknown?: never;
  }

  /**
   * Developer JWT linked account with key ID and subject.
   *
   * @public
   */
  export interface DeveloperJwtMember {
    email?: never;
    sms?: never;
    developerJwt: LinkedAccountDeveloperJwt;
    oAuth2?: never;
    $unknown?: never;
  }

  /**
   * OAuth2 provider linked account (Google, Apple, X, Telegram, GitHub).
   *
   * @public
   */
  export interface OAuth2Member {
    email?: never;
    sms?: never;
    developerJwt?: never;
    oAuth2: LinkedAccountOAuth2;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    email?: never;
    sms?: never;
    developerJwt?: never;
    oAuth2?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    email: (value: LinkedAccountEmail) => T;
    sms: (value: LinkedAccountSms) => T;
    developerJwt: (value: LinkedAccountDeveloperJwt) => T;
    oAuth2: (value: LinkedAccountOAuth2) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Embedded crypto wallet instrument details.
 *
 * @public
 */
export interface EmbeddedCryptoWallet {
  /**
   * The blockchain network for this embedded crypto wallet. Supported networks: ETHEREUM, SOLANA.
   *
   * @public
   */
  network: CryptoWalletNetwork | undefined;

  /**
   * List of linked accounts linked to this wallet. Each represents a way the end user can authenticate to this wallet.
   *
   * @public
   */
  linkedAccounts: LinkedAccount[] | undefined;

  /**
   * The wallet address on the specified blockchain network.
   *
   * @public
   */
  walletAddress?: string | undefined;

  /**
   * URL for the end user to complete a provider-specific action such as wallet linking or onboarding.
   *
   * @public
   */
  redirectUrl?: string | undefined;
}

/**
 * Details specific to the instrument type.
 *
 * @public
 */
export type PaymentInstrumentDetails =
  | PaymentInstrumentDetails.EmbeddedCryptoWalletMember
  | PaymentInstrumentDetails.$UnknownMember;

/**
 * @public
 */
export namespace PaymentInstrumentDetails {
  /**
   * Embedded crypto wallet managed directly by end user.
   *
   * @public
   */
  export interface EmbeddedCryptoWalletMember {
    embeddedCryptoWallet: EmbeddedCryptoWallet;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    embeddedCryptoWallet?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    embeddedCryptoWallet: (value: EmbeddedCryptoWallet) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Request structure for creating a payment instrument.
 *
 * @public
 */
export interface CreatePaymentInstrumentRequest {
  /**
   * The user ID associated with this payment instrument.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment instrument.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment connector to use for this instrument.
   *
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * The type of payment instrument being created.
   *
   * @public
   */
  paymentInstrumentType: PaymentInstrumentType | undefined;

  /**
   * The details of the payment instrument.
   *
   * @public
   */
  paymentInstrumentDetails: PaymentInstrumentDetails | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Represents a payment instrument.
 *
 * @public
 */
export interface PaymentInstrument {
  /**
   * The unique identifier for this payment instrument.
   *
   * @public
   */
  paymentInstrumentId: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment instrument.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment connector associated with this instrument.
   *
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * The user ID associated with this payment instrument.
   *
   * @public
   */
  userId: string | undefined;

  /**
   * The type of payment instrument (e.g., EMBEDDED_CRYPTO_WALLET).
   *
   * @public
   */
  paymentInstrumentType: PaymentInstrumentType | undefined;

  /**
   * The details specific to the payment instrument type.
   *
   * @public
   */
  paymentInstrumentDetails: PaymentInstrumentDetails | undefined;

  /**
   * The timestamp when this payment instrument was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The current status of this payment instrument.
   *
   * @public
   */
  status: PaymentInstrumentStatus | undefined;

  /**
   * The timestamp when this payment instrument was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Response structure for creating a payment instrument.
 *
 * @public
 */
export interface CreatePaymentInstrumentResponse {
  /**
   * The created payment instrument.
   *
   * @public
   */
  paymentInstrument: PaymentInstrument | undefined;
}

/**
 * Request structure for deleting a payment instrument.
 *
 * @public
 */
export interface DeletePaymentInstrumentRequest {
  /**
   * The user ID making the delete request. Must match the instrument's userId.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The payment manager ARN. Must match the instrument's paymentManagerArn.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The payment connector ID. Must match the instrument's paymentConnectorId.
   *
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * The payment instrument ID to delete.
   *
   * @public
   */
  paymentInstrumentId: string | undefined;
}

/**
 * Response structure for deleting a payment instrument.
 *
 * @public
 */
export interface DeletePaymentInstrumentResponse {
  /**
   * The status of the instrument after deletion. Always DELETED for successful soft delete.
   *
   * @public
   */
  status: PaymentInstrumentStatus | undefined;
}

/**
 * Request structure for getting a payment instrument.
 *
 * @public
 */
export interface GetPaymentInstrumentRequest {
  /**
   * The user ID associated with this payment instrument.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment instrument.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment connector.
   *
   * @public
   */
  paymentConnectorId?: string | undefined;

  /**
   * The ID of the payment instrument to retrieve.
   *
   * @public
   */
  paymentInstrumentId: string | undefined;
}

/**
 * Response structure for getting a payment instrument.
 *
 * @public
 */
export interface GetPaymentInstrumentResponse {
  /**
   * The payment instrument details.
   *
   * @public
   */
  paymentInstrument: PaymentInstrument | undefined;
}

/**
 * Request structure for getting payment instrument balance.
 *
 * @public
 */
export interface GetPaymentInstrumentBalanceRequest {
  /**
   * The user ID associated with this payment instrument.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment instrument.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment connector associated with this instrument.
   *
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * The ID of the payment instrument to query balance for.
   *
   * @public
   */
  paymentInstrumentId: string | undefined;

  /**
   * The specific blockchain chain to query balance on. Required because balances are chain-specific.
   *
   * @public
   */
  chain: BlockchainChainId | undefined;

  /**
   * The token to query balance for. Only tokens supported for X402 payments are returned.
   *
   * @public
   */
  token: InstrumentBalanceToken | undefined;
}

/**
 * A single token balance entry.
 *
 * @public
 */
export interface TokenBalance {
  /**
   * Raw balance in the smallest denomination (e.g., USDC base units where 1 USDC = 1000000).
   *
   * @public
   */
  amount: string | undefined;

  /**
   * Number of decimal places for the token (e.g., 6 for USDC).
   *
   * @public
   */
  decimals: number | undefined;

  /**
   * The supported token for this balance.
   *
   * @public
   */
  token: InstrumentBalanceToken | undefined;

  /**
   * The blockchain network family (ETHEREUM or SOLANA).
   *
   * @public
   */
  network: CryptoWalletNetwork | undefined;

  /**
   * The specific blockchain chain.
   *
   * @public
   */
  chain: BlockchainChainId | undefined;
}

/**
 * Response structure for getting payment instrument balance.
 *
 * @public
 */
export interface GetPaymentInstrumentBalanceResponse {
  /**
   * The ID of the payment instrument.
   *
   * @public
   */
  paymentInstrumentId: string | undefined;

  /**
   * The balance of the supported token on the requested chain.
   *
   * @public
   */
  tokenBalance: TokenBalance | undefined;
}

/**
 * Request structure for listing payment instruments.
 *
 * @public
 */
export interface ListPaymentInstrumentsRequest {
  /**
   * The user ID associated with the payment instruments.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns the payment instruments.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment connector to filter by.
   *
   * @public
   */
  paymentConnectorId?: string | undefined;

  /**
   * Token for pagination to retrieve the next set of results.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Maximum number of results to return in a single response.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Summary of a payment instrument for list operations.
 *
 * @public
 */
export interface PaymentInstrumentSummary {
  /**
   * The unique identifier for this payment instrument.
   *
   * @public
   */
  paymentInstrumentId: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment instrument.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment connector associated with this instrument.
   *
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * The user ID associated with this payment instrument.
   *
   * @public
   */
  userId: string | undefined;

  /**
   * The type of payment instrument (e.g., EMBEDDED_CRYPTO_WALLET).
   *
   * @public
   */
  paymentInstrumentType: PaymentInstrumentType | undefined;

  /**
   * The current status of this payment instrument.
   *
   * @public
   */
  status: PaymentInstrumentStatus | undefined;

  /**
   * The timestamp when this payment instrument was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when this payment instrument was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Response structure for listing payment instruments.
 *
 * @public
 */
export interface ListPaymentInstrumentsResponse {
  /**
   * List of payment instrument summaries matching the request criteria.
   *
   * @public
   */
  paymentInstruments: PaymentInstrumentSummary[] | undefined;

  /**
   * Token for pagination to retrieve the next set of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Request structure for authorizing a payment intent.
 *
 * @public
 */
export interface AuthorizePaymentIntentRequest {
  /**
   * The user ID associated with this payment intent.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment intent.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment intent to authorize. The payment intent must be in the `INITIATED` status.
   *
   * @public
   */
  paymentIntentId: string | undefined;

  /**
   * The result that the payment provider returns after the buyer completes the provider's checkout. The content depends on the payment
   * provider:
   *
   * - Amazon Pay - Required. The Amazon Pay checkout session ID.
   * - PayPal - Not required.
   * - Stripe - Not required. The buyer confirms the payment in the browser.
   *
   * @public
   */
  partnerCallbackResult?: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * A monetary amount and its currency, for a payment intent or a capture.
 *
 * @public
 */
export interface PaymentIntentAmount {
  /**
   * The numeric value of the amount.
   *
   * @public
   */
  value: string | undefined;

  /**
   * The currency of the amount. Valid values:
   *
   * - `USD` - US dollar.
   * - `EUR` - Euro.
   *
   * @public
   */
  currency: PaymentIntentCurrency | undefined;
}

/**
 * A capture of funds for a payment intent. `CapturePaymentIntent` creates a capture, and so does `AuthorizePaymentIntent` for the
 * `INSTANT` capture strategy.
 *
 * @public
 */
export interface Capture {
  /**
   * The ID of the capture.
   *
   * @public
   */
  captureId: string | undefined;

  /**
   * The amount captured.
   *
   * @public
   */
  captureAmount: PaymentIntentAmount | undefined;

  /**
   * The status of the capture. Valid values:
   *
   * - `CAPTURE_PENDING` - The payment provider accepted the capture but hasn't confirmed it yet, for example a PayPal capture with the
   *   status `PENDING` or an Amazon Pay capture with the status `Pending`. A pending capture isn't counted in the payment intent's
   *   `capturedAmount` until it settles.
   * - `CAPTURED` - The funds were captured.
   * - `FAILED` - The capture failed.
   *
   * @public
   */
  status: CaptureStatus | undefined;

  /**
   * The payment provider's reference for the capture, such as the Stripe PaymentIntent or charge ID, or the PayPal or Amazon Pay capture
   * ID.
   *
   * @public
   */
  partnerCaptureReference?: string | undefined;

  /**
   * The time when the capture was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time when the capture was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * The parts of a payment intent's total that aren't line items. Each amount is optional, must be zero or more, and must be in the same
 * currency as `totalAmount`.
 *
 * @public
 */
export interface PaymentIntentAmountBreakdown {
  /**
   * The shipping charge for the order.
   *
   * @public
   */
  shipping?: PaymentIntentAmount | undefined;

  /**
   * The tax charged on the order.
   *
   * @public
   */
  tax?: PaymentIntentAmount | undefined;

  /**
   * The discount applied to the order, as a positive amount that is subtracted from the total.
   *
   * @public
   */
  discount?: PaymentIntentAmount | undefined;
}

/**
 * A line item in a payment intent.
 *
 * @public
 */
export interface PaymentLineItem {
  /**
   * The SKU of this line item.
   *
   * @public
   */
  sku: string | undefined;

  /**
   * The quantity of this line item. Must be at least 1.
   *
   * @public
   */
  quantity: number | undefined;

  /**
   * The unit price of one item. The line total is `amount` × `quantity`.
   *
   * @public
   */
  amount: PaymentIntentAmount | undefined;
}

/**
 * The merchant (payee) that receives a payment.
 *
 * @public
 */
export interface Merchant {
  /**
   * The name of the merchant. The buyer approval widget shows it to the buyer.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The website URL of the merchant. The buyer approval widget shows it so that the buyer can confirm who they are paying.
   *
   * @public
   */
  website?: string | undefined;
}

/**
 * The checkout details for a payment intent.
 *
 * @public
 */
export interface PaymentIntentCheckoutDetails {
  /**
   * The line items in this payment intent. When you provide line items, the sum of `amount` × `quantity` across them, plus
   * `amountBreakdown.shipping` and `amountBreakdown.tax`, minus `amountBreakdown.discount`, must equal `totalAmount`. For a payment intent
   * that uses the `UPTO` amount mode, where `totalAmount` is a maximum, the sum must not exceed it.
   *
   * @public
   */
  lineItems?: PaymentLineItem[] | undefined;

  /**
   * The total amount of this payment intent.
   *
   * @public
   */
  totalAmount: PaymentIntentAmount | undefined;

  /**
   * The shipping, tax, and discount that make up `totalAmount` together with the line items. If you omit it, none of them apply.
   *
   * @public
   */
  amountBreakdown?: PaymentIntentAmountBreakdown | undefined;

  /**
   * How the service interprets `totalAmount`. If you omit it, the default is `EXACT`. Valid values:
   *
   * - `EXACT` - Charges exactly the total amount. This is the default, for a purchase that the buyer completes now.
   * - `UPTO` - Treats the total amount as a maximum. Off-session charges can add up to this amount, and the service rejects any charge that
   *   would take the total above it. Use it with the `SETUP` capture strategy.
   *
   * @public
   */
  amountMode?: AmountMode | undefined;

  /**
   * The URL to redirect the buyer to after they select a payment method.
   *
   * @public
   */
  returnUrl?: string | undefined;

  /**
   * Your reference for this payment intent, such as an order number. The service sends it to the payment provider.
   *
   * @public
   */
  referenceId?: string | undefined;

  /**
   * The merchant (payee) that receives this payment. The service records the merchant when the buyer approves the payment intent, so the
   * agent doesn't provide it at authorization.
   *
   * @public
   */
  merchant: Merchant | undefined;
}

/**
 * A payment intent, which represents a buyer's intention to pay a merchant.
 *
 * @public
 */
export interface PaymentIntent {
  /**
   * The ID of the payment intent.
   *
   * @public
   */
  paymentIntentId: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment intent.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The version of the payment intent that this response represents. Buyer approval applies to a specific version.
   *
   * @public
   */
  version: number | undefined;

  /**
   * The buyer approval status of the current version of the payment intent. Valid values:
   *
   * - `BUYER_APPROVAL_REQUIRED` - The buyer hasn't started approving the current version of the payment intent.
   * - `BUYER_APPROVAL_IN_PROGRESS` - The buyer opened the buyer approval URL and hasn't decided yet.
   * - `BUYER_APPROVAL_CONFIRMED` - The buyer approved the current version of the payment intent.
   * - `BUYER_APPROVAL_REJECTED` - The buyer declined the current version of the payment intent.
   * - `BUYER_APPROVAL_EXPIRED` - The buyer approval expired before the buyer decided.
   *
   * @public
   */
  buyerApprovalStatus: BuyerApprovalStatus | undefined;

  /**
   * The ID of the payment connector that you specified when you created the payment intent.
   *
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * The checkout details for this payment intent.
   *
   * @public
   */
  checkoutDetails: PaymentIntentCheckoutDetails | undefined;

  /**
   * The status of the payment intent. Valid values:
   *
   * - `CREATED` - The payment intent was created.
   * - `INITIATED` - The payment intent was initiated with the payment provider.
   * - `AUTHORIZED` - The funds are authorized (held) but not yet captured. Applies to the `FUTURE` capture strategy.
   * - `PARTIALLY_CAPTURED` - Part of the authorized funds was captured, and more captures can follow. For the `SETUP` capture strategy,
   *   part of the total amount was charged off-session, and more charges can follow until the total amount is reached.
   * - `CAPTURED` - The funds were captured.
   * - `FAILED` - The payment failed, for example because it was declined, the authorization expired, or a terminal error occurred.
   * - `CANCELLED` - The payment intent was cancelled before authorization, or its authorization was voided.
   * - `SAVE_PENDING` - For the `SETUP` capture strategy, the Stripe-hosted setup Checkout Session was created and is waiting for the buyer
   *   to save a payment method.
   * - `SAVED` - For the `SETUP` capture strategy, a payment method was saved and can be charged off-session.
   * - `SAVE_FAILED` - For the `SETUP` capture strategy, the buyer abandoned or failed to save a payment method. This status is terminal.
   * - `REAUTH_REQUIRED` - For the `SETUP` capture strategy, the first off-session charge requires the buyer to authenticate again. This
   *   status is terminal. A later charge that requires authentication fails without changing a `PARTIALLY_CAPTURED` payment intent.
   * - `PAYMENT_DECLINED` - For the `SETUP` capture strategy, the first off-session charge against the saved payment method was declined.
   *   This status is terminal. A later declined charge fails without changing a `PARTIALLY_CAPTURED` payment intent.
   *
   * @public
   */
  status: PaymentIntentStatus | undefined;

  /**
   * When the funds are captured. You set it when you create the payment intent. Valid values:
   *
   * - `INSTANT` - Captures the funds when the payment intent is authorized.
   * - `FUTURE` - Holds the funds when the payment intent is authorized, so that you can capture them later with `CapturePaymentIntent`.
   * - `SETUP` - Saves a payment method without charging it. The service starts a Stripe-hosted Checkout Session in setup mode. Later
   *   `CapturePaymentIntent` calls charge the saved payment method off-session, one or more times, until the charges reach the total
   *   amount. Use it with the `UPTO` amount mode. Supported for Stripe payment connectors only.
   *
   * @public
   */
  captureStrategy?: CaptureStrategy | undefined;

  /**
   * The amount held at authorization, for the `FUTURE` capture strategy. It is normally equal to `checkoutDetails.totalAmount`.
   *
   * @public
   */
  authorizedAmount?: PaymentIntentAmount | undefined;

  /**
   * The total amount captured across all captures.
   *
   * @public
   */
  capturedAmount?: PaymentIntentAmount | undefined;

  /**
   * The payment provider's reference for the payment session that `InitiatePaymentIntent` created.
   *
   * @public
   */
  partnerIntentReference?: string | undefined;

  /**
   * The payment provider's authorization reference, such as the Stripe PaymentIntent ID, the PayPal authorization ID, or the Amazon Pay
   * charge ID. It is used to capture or cancel the payment intent.
   *
   * @public
   */
  partnerAuthorizationReference?: string | undefined;

  /**
   * The captures of this payment intent, returned by `GetPaymentIntent`. The list is empty until the first capture.
   *
   * @public
   */
  captures?: Capture[] | undefined;

  /**
   * The time when the payment intent was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time when the payment intent was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Response structure for authorizing a payment intent.
 *
 * @public
 */
export interface AuthorizePaymentIntentResponse {
  /**
   * The updated payment intent. Its status is `AUTHORIZED` for the `FUTURE` capture strategy and `CAPTURED` for the `INSTANT` capture
   * strategy. Its `partnerAuthorizationReference` contains the payment provider's authorization reference.
   *
   * For the `INSTANT` capture strategy, if the payment provider accepted the capture but hasn't settled it (capture status
   * `CAPTURE_PENDING`), the payment intent stays `INITIATED`. Call `AuthorizePaymentIntent` again to refresh it.
   *
   * @public
   */
  paymentIntent: PaymentIntent | undefined;

  /**
   * The capture created at authorization, for the `INSTANT` capture strategy.
   *
   * @public
   */
  capture?: Capture | undefined;
}

/**
 * Request structure for cancelling a payment intent.
 *
 * @public
 */
export interface CancelPaymentIntentRequest {
  /**
   * The user ID associated with this payment intent.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment intent.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment intent to cancel.
   *
   * @public
   */
  paymentIntentId: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Response structure for cancelling a payment intent.
 *
 * @public
 */
export interface CancelPaymentIntentResponse {
  /**
   * The updated payment intent, with the status `CANCELLED`.
   *
   * @public
   */
  paymentIntent: PaymentIntent | undefined;
}

/**
 * Request structure for capturing a payment intent.
 *
 * @public
 */
export interface CapturePaymentIntentRequest {
  /**
   * The user ID associated with this payment intent.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment intent.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment intent to capture. The payment intent must be in the `AUTHORIZED` or `PARTIALLY_CAPTURED` status, or, for the
   * `SETUP` capture strategy, in the `SAVED` status.
   *
   * @public
   */
  paymentIntentId: string | undefined;

  /**
   * The amount to capture. If you omit it, the service captures the remaining authorized amount, or, for the `SETUP` capture strategy,
   * charges the rest of the total amount.
   *
   * @public
   */
  captureAmount?: PaymentIntentAmount | undefined;

  /**
   * A unique, case-sensitive identifier for this capture. The Amazon Web Services SDKs and the Amazon Web Services CLI generate one
   * automatically.
   *
   * Because you can capture a payment intent more than once, the token is what distinguishes a retry from a new capture. To retry a
   * capture, use the same `clientToken`: the original result is returned, and the payment provider doesn't charge the buyer again. A new
   * `clientToken` always requests a new capture.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Response structure for capturing a payment intent.
 *
 * @public
 */
export interface CapturePaymentIntentResponse {
  /**
   * The updated payment intent, with the status `CAPTURED` or `PARTIALLY_CAPTURED` and the updated `capturedAmount`.
   *
   * @public
   */
  paymentIntent: PaymentIntent | undefined;

  /**
   * The capture that was created.
   *
   * @public
   */
  capture: Capture | undefined;
}

/**
 * Request structure for creating a buyer approval URL.
 *
 * @public
 */
export interface CreateBuyerApprovalUrlRequest {
  /**
   * The user ID associated with this payment intent.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment intent.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment intent whose current version the buyer approves.
   *
   * @public
   */
  paymentIntentId: string | undefined;

  /**
   * The exact origin of the web page that is permitted to embed the buyer approval widget.
   *
   * @public
   */
  parentOrigin: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. A retry with the same token returns the
   * original URL.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Response structure for creating a buyer approval URL.
 *
 * @public
 */
export interface CreateBuyerApprovalUrlResponse {
  /**
   * The ID of the payment intent that the buyer approval URL is for.
   *
   * @public
   */
  paymentIntentId: string | undefined;

  /**
   * The version of the payment intent that the buyer approves through this URL.
   *
   * @public
   */
  paymentIntentVersion: number | undefined;

  /**
   * The URL that opens buyer approval for the payment intent.
   *
   * @public
   */
  buyerApprovalUrl: string | undefined;

  /**
   * The time by which the URL must first be opened.
   *
   * @public
   */
  expiresAt: Date | undefined;
}

/**
 * Request structure for creating a payment intent.
 *
 * @public
 */
export interface CreatePaymentIntentRequest {
  /**
   * The user ID associated with this payment intent.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment intent.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment connector that processes this payment intent.
   *
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * The checkout details for this payment intent, including the line items and the total amount.
   *
   * @public
   */
  checkoutDetails: PaymentIntentCheckoutDetails | undefined;

  /**
   * When the funds are captured. Valid values:
   *
   * - `INSTANT` - Captures the funds when the payment intent is authorized.
   * - `FUTURE` - Holds the funds when the payment intent is authorized, so that you can capture them later with `CapturePaymentIntent`.
   * - `SETUP` - Saves a payment method without charging it. The service starts a Stripe-hosted Checkout Session in setup mode. Later
   *   `CapturePaymentIntent` calls charge the saved payment method off-session, one or more times, until the charges reach the total
   *   amount. Use it with the `UPTO` amount mode. Supported for Stripe payment connectors only.
   *
   * @public
   */
  captureStrategy: CaptureStrategy | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Response structure for creating a payment intent.
 *
 * @public
 */
export interface CreatePaymentIntentResponse {
  /**
   * The payment intent that you created.
   *
   * @public
   */
  paymentIntent: PaymentIntent | undefined;
}

/**
 * Request structure for getting a payment intent.
 *
 * @public
 */
export interface GetPaymentIntentRequest {
  /**
   * The user ID associated with this payment intent.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment intent.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment intent to get.
   *
   * @public
   */
  paymentIntentId: string | undefined;
}

/**
 * Response structure for getting a payment intent.
 *
 * @public
 */
export interface GetPaymentIntentResponse {
  /**
   * The requested payment intent.
   *
   * @public
   */
  paymentIntent: PaymentIntent | undefined;
}

/**
 * Request structure for initiating a payment intent.
 *
 * @public
 */
export interface InitiatePaymentIntentRequest {
  /**
   * The user ID associated with this payment intent.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this payment intent.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment intent to initiate.
   *
   * @public
   */
  paymentIntentId: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Response structure for initiating a payment intent.
 *
 * @public
 */
export interface InitiatePaymentIntentResponse {
  /**
   * The ARN of the payment manager.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment connector that the payment intent was initiated with.
   *
   * @public
   */
  paymentConnectorId: string | undefined;

  /**
   * The ID of the payment intent that was initiated.
   *
   * @public
   */
  paymentIntentId: string | undefined;

  /**
   * The payment provider's reference for the payment session, which your checkout page uses to show the provider's payment experience.
   *
   * @public
   */
  partnerIntentReference: string | undefined;

  /**
   * The data that your checkout page needs to show the payment provider's payment experience.
   *
   * For the `SETUP` capture strategy, this contains the URL of the Stripe-hosted Checkout Session where the buyer saves a payment method
   * without being charged. `InitiatePaymentIntent` creates this Checkout Session; `CreatePaymentIntent` doesn't.
   *
   * @public
   */
  partnerIntentData: __DocumentType | undefined;
}

/**
 * Represents a monetary amount with a currency.
 *
 * @public
 */
export interface Amount {
  /**
   * The numeric value of the amount.
   *
   * @public
   */
  value: string | undefined;

  /**
   * The currency code for the amount.
   *
   * @public
   */
  currency: Currency | undefined;
}

/**
 * The spending limits configuration for a payment session.
 *
 * @public
 */
export interface SessionLimits {
  /**
   * The maximum amount that can be spent in the session.
   *
   * @public
   */
  maxSpendAmount: Amount | undefined;
}

/**
 * Request structure for creating a payment session.
 *
 * @public
 */
export interface CreatePaymentSessionRequest {
  /**
   * The user ID associated with this payment session.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this session.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The spending limits for this payment session.
   *
   * @public
   */
  limits?: SessionLimits | undefined;

  /**
   * The session expiry time in minutes. Must be between 15 and 480 minutes.
   *
   * @public
   */
  expiryTimeInMinutes: number | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The available spending limits for a payment session.
 *
 * @public
 */
export interface AvailableLimits {
  /**
   * The remaining available amount that can be spent.
   *
   * @public
   */
  availableSpendAmount?: Amount | undefined;

  /**
   * The timestamp when the available limits were last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * A payment session for managing payment transactions.
 *
 * @public
 */
export interface PaymentSession {
  /**
   * The unique identifier of the payment session.
   *
   * @public
   */
  paymentSessionId: string | undefined;

  /**
   * The ARN of the payment manager that owns this session.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The spending limits for the payment session.
   *
   * @public
   */
  limits?: SessionLimits | undefined;

  /**
   * The user ID associated with this session.
   *
   * @public
   */
  userId: string | undefined;

  /**
   * The session expiry time in minutes.
   *
   * @public
   */
  expiryTimeInMinutes: number | undefined;

  /**
   * The timestamp when the session was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The current available spending limits.
   *
   * @public
   */
  availableLimits?: AvailableLimits | undefined;

  /**
   * The timestamp when the session was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Response structure for creating a payment session.
 *
 * @public
 */
export interface CreatePaymentSessionResponse {
  /**
   * The created payment session.
   *
   * @public
   */
  paymentSession: PaymentSession | undefined;
}

/**
 * Request structure for deleting a payment session.
 *
 * @public
 */
export interface DeletePaymentSessionRequest {
  /**
   * The user ID making the delete request. Must match the session's userId.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The payment manager ARN. Must match the session's paymentManagerArn.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The payment session ID to delete.
   *
   * @public
   */
  paymentSessionId: string | undefined;
}

/**
 * Response structure for deleting a payment session.
 *
 * @public
 */
export interface DeletePaymentSessionResponse {
  /**
   * The status of the deletion. Always DELETED for successful hard delete.
   *
   * @public
   */
  status: PaymentSessionStatus | undefined;
}

/**
 * Request structure for getting a payment session.
 *
 * @public
 */
export interface GetPaymentSessionRequest {
  /**
   * The user ID associated with this payment session.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns this session.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment session to retrieve.
   *
   * @public
   */
  paymentSessionId: string | undefined;
}

/**
 * Response structure for getting a payment session.
 *
 * @public
 */
export interface GetPaymentSessionResponse {
  /**
   * The payment session details.
   *
   * @public
   */
  paymentSession: PaymentSession | undefined;
}

/**
 * Request structure for listing payment sessions.
 *
 * @public
 */
export interface ListPaymentSessionsRequest {
  /**
   * The user ID associated with the payment sessions.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager that owns the sessions.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * Token for pagination to retrieve the next set of results.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Maximum number of results to return in a single response.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Summary information about a payment session.
 *
 * @public
 */
export interface PaymentSessionSummary {
  /**
   * The unique identifier of the payment session.
   *
   * @public
   */
  paymentSessionId: string | undefined;

  /**
   * The ARN of the payment manager that owns this session.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The user ID associated with this session.
   *
   * @public
   */
  userId: string | undefined;

  /**
   * The session expiry time in minutes.
   *
   * @public
   */
  expiryTimeInMinutes: number | undefined;

  /**
   * The timestamp when the session was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the session was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Response structure for listing payment sessions.
 *
 * @public
 */
export interface ListPaymentSessionsResponse {
  /**
   * List of payment session summaries matching the request criteria.
   *
   * @public
   */
  paymentSessions: PaymentSessionSummary[] | undefined;

  /**
   * Token for pagination to retrieve the next set of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * An elliptic curve public key in JSON Web Key (JWK) format, as described in RFC 7518 section 6.2, used to bind a payment token to the
 * agent.
 *
 * @public
 */
export interface DpopJwk {
  /**
   * The key type. The only valid value is `EC`.
   *
   * @public
   */
  kty: JwkKeyType | undefined;

  /**
   * The elliptic curve of the key.
   *
   * @public
   */
  crv: JwkEllipticCurve | undefined;

  /**
   * The x-coordinate of the elliptic curve point, base64url-encoded.
   *
   * @public
   */
  x: string | undefined;

  /**
   * The y-coordinate of the elliptic curve point, base64url-encoded.
   *
   * @public
   */
  y: string | undefined;
}

/**
 * Optional settings for an Amazon Web Services Billing payment.
 *
 * @public
 */
export interface AwsBillingPaymentOptions {
  /**
   * The agent's public key for Demonstrating Proof of Possession (DPoP), as described in RFC 9449. If you specify a key, the payment token
   * is bound to it, and the seller can verify that the token is presented by the holder of the matching private key. If you don't specify a
   * key, the payment token isn't bound to a key.
   *
   * @public
   */
  dpopJwk?: DpopJwk | undefined;
}

/**
 * The input for an Amazon Web Services Billing x402 payment. The payment pays an Amazon Web Services Marketplace seller's x402 (HTTP 402)
 * payment requirement and is billed to the Amazon Web Services account that owns the payment manager, through the payment manager's
 * Amazon Web Services Billing payment connector.
 *
 * @public
 */
export interface AwsBillingX402PaymentInput {
  /**
   * The x402 protocol version of the seller's HTTP 402 response, from its `x402Version` field. For example, `2`.
   *
   * @public
   */
  version: string | undefined;

  /**
   * The seller's x402 payment requirement for Amazon Web Services Billing, passed unchanged as a JSON object. The service reads the
   * seller-signed quote token from `extra.quoteToken` and returns a `ValidationException` if it is missing or invalid. Any change to the
   * quote token invalidates its signature.
   *
   * @public
   */
  payload: __DocumentType | undefined;

  /**
   * Optional settings for the Amazon Web Services Billing payment.
   *
   * @public
   */
  options?: AwsBillingPaymentOptions | undefined;
}

/**
 * The input for a crypto X402 payment.
 *
 * @public
 */
export interface CryptoX402PaymentInput {
  /**
   * The version of the X402 protocol.
   *
   * @public
   */
  version: string | undefined;

  /**
   * The X402 payment payload.
   *
   * @public
   */
  payload: __DocumentType | undefined;

  /**
   * The maximum on-chain Permit2 allowance to grant before signing the payment authorization, in the asset's smallest denomination. This
   * field is valid only for the `upto` (metered) scheme; supplying it for the `exact` scheme returns a validation error.
   *
   * When set, the service approves an ERC-20 allowance for this amount before processing the payment. The approval sets, rather than adds
   * to, the wallet's allowance. Set this field only when the wallet needs approving, for example on its first `upto` payment, to avoid a
   * redundant on-chain transaction. Omit the field to skip allowance handling. This is the default, and the only behavior for the `exact`
   * scheme.
   *
   * @public
   */
  permit2AllowanceLimit?: string | undefined;
}

/**
 * Contains the payment challenge from a 402 Payment Required response. Forward the raw `WWW-Authenticate: Payment` header value verbatim.
 * In response, you receive a payment credential that satisfies the challenge. Provide exactly one challenge per request.
 *
 * @public
 */
export interface MppPaymentInput {
  /**
   * The MPP protocol version, for example "1" or "2".
   *
   * @public
   */
  version: string | undefined;

  /**
   * The raw `WWW-Authenticate: Payment` header value from the 402 response, passed verbatim. Provide exactly one entry. The service uses
   * this value to generate the payment credential.
   *
   * @public
   */
  wwwAuthenticateHeaders: string[] | undefined;

  /**
   * Authorizes the service to sign a payment whose blockchain network (gas) fees are charged to your wallet, on top of the payment amount.
   *
   * The challenge indicates who sponsors the network fees. When the challenge does not sponsor them, the service signs the payment only if
   * this field is `true`. Otherwise it returns a validation error, so you can decide whether to pay the fees or obtain a challenge that
   * sponsors them.
   *
   * Optional. When omitted or `false`, you decline to pay network fees. This field has no effect on challenges that already sponsor the
   * fees.
   *
   * @public
   */
  buyerPaysGasFees?: boolean | undefined;
}

/**
 * The payment input details, which vary by payment type.
 *
 * @public
 */
export type PaymentInput =
  | PaymentInput.AwsBillingX402Member
  | PaymentInput.CryptoX402Member
  | PaymentInput.MppMember
  | PaymentInput.$UnknownMember;

/**
 * @public
 */
export namespace PaymentInput {
  /**
   * Input for a crypto X402 payment.
   *
   * @public
   */
  export interface CryptoX402Member {
    cryptoX402: CryptoX402PaymentInput;
    mpp?: never;
    awsBillingX402?: never;
    $unknown?: never;
  }

  /**
   * Contains the payment challenge from a 402 Payment Required response. Forward the raw `WWW-Authenticate: Payment` header value verbatim.
   * In response, you receive a payment credential that satisfies the challenge. Provide exactly one challenge per request.
   *
   * @public
   */
  export interface MppMember {
    cryptoX402?: never;
    mpp: MppPaymentInput;
    awsBillingX402?: never;
    $unknown?: never;
  }

  /**
   * Input for an Amazon Web Services Billing x402 payment, which pays an Amazon Web Services Marketplace seller's quote and charges it to
   * the Amazon Web Services account that owns the payment manager.
   *
   * @public
   */
  export interface AwsBillingX402Member {
    cryptoX402?: never;
    mpp?: never;
    awsBillingX402: AwsBillingX402PaymentInput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    cryptoX402?: never;
    mpp?: never;
    awsBillingX402?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    cryptoX402: (value: CryptoX402PaymentInput) => T;
    mpp: (value: MppPaymentInput) => T;
    awsBillingX402: (value: AwsBillingX402PaymentInput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Request structure for processing a payment.
 *
 * @public
 */
export interface ProcessPaymentRequest {
  /**
   * The user ID associated with this payment.
   *
   * @public
   */
  userId?: string | undefined;

  /**
   * The agent name associated with this request, used for observability.
   *
   * @public
   */
  agentName?: string | undefined;

  /**
   * The ARN of the payment manager.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment session.
   *
   * @public
   */
  paymentSessionId: string | undefined;

  /**
   * The ID of the payment instrument to use. For the `CRYPTO_X402` and `MPP` payment types, specify the ID of a payment instrument that you
   * created. For the `AWS_BILLING_X402` payment type, specify the service-managed instrument ID `aws.agentcorepayments.awsbilling.v1`. You
   * don't create this instrument; it's available for any payment manager that has an Amazon Web Services Billing payment connector.
   *
   * @public
   */
  paymentInstrumentId: string | undefined;

  /**
   * The type of payment to process.
   *
   * @public
   */
  paymentType: PaymentType | undefined;

  /**
   * The payment input details specific to the payment type.
   *
   * @public
   */
  paymentInput: PaymentInput | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The output of an Amazon Web Services Billing x402 payment.
 *
 * @public
 */
export interface AwsBillingX402PaymentOutput {
  /**
   * The x402 protocol version. This is the same value as the `version` in the request.
   *
   * @public
   */
  version: string | undefined;

  /**
   * The payment token, a signed JSON Web Token (JWT). Include it when you retry your request to the seller. Treat the payment token as a
   * credential: don't log or share it.
   *
   * @public
   */
  paymentToken: string | undefined;
}

/**
 * The output from a crypto X402 payment.
 *
 * @public
 */
export interface CryptoX402PaymentOutput {
  /**
   * The version of the X402 protocol.
   *
   * @public
   */
  version: string | undefined;

  /**
   * The X402 payment response payload.
   *
   * @public
   */
  payload: __DocumentType | undefined;
}

/**
 * Contains the payment credential, ready to retry the request.
 *
 * @public
 */
export interface MppPaymentOutput {
  /**
   * The MPP protocol version, for example "1" or "2".
   *
   * @public
   */
  version: string | undefined;

  /**
   * The id of the challenge that was paid, echoed from the input challenge so you can correlate the result without decoding the credential.
   *
   * @public
   */
  selectedPaymentId: string | undefined;

  /**
   * Ready-to-send value for the `Authorization` header, in the form "Payment &lt;base64url-token&gt;". Attach this header and retry the
   * original request. To inspect the full credential, base64url-decode the token.
   *
   * @public
   */
  paymentCredential: string | undefined;
}

/**
 * The payment output details, which vary by payment type.
 *
 * @public
 */
export type PaymentOutput =
  | PaymentOutput.AwsBillingX402Member
  | PaymentOutput.CryptoX402Member
  | PaymentOutput.MppMember
  | PaymentOutput.$UnknownMember;

/**
 * @public
 */
export namespace PaymentOutput {
  /**
   * Output from a crypto X402 payment.
   *
   * @public
   */
  export interface CryptoX402Member {
    cryptoX402: CryptoX402PaymentOutput;
    mpp?: never;
    awsBillingX402?: never;
    $unknown?: never;
  }

  /**
   * Contains the payment credential, ready to retry the request.
   *
   * @public
   */
  export interface MppMember {
    cryptoX402?: never;
    mpp: MppPaymentOutput;
    awsBillingX402?: never;
    $unknown?: never;
  }

  /**
   * Output from an Amazon Web Services Billing x402 payment.
   *
   * @public
   */
  export interface AwsBillingX402Member {
    cryptoX402?: never;
    mpp?: never;
    awsBillingX402: AwsBillingX402PaymentOutput;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    cryptoX402?: never;
    mpp?: never;
    awsBillingX402?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    cryptoX402: (value: CryptoX402PaymentOutput) => T;
    mpp: (value: MppPaymentOutput) => T;
    awsBillingX402: (value: AwsBillingX402PaymentOutput) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Response structure for processing a payment.
 *
 * @public
 */
export interface ProcessPaymentResponse {
  /**
   * The unique identifier of the processed payment.
   *
   * @public
   */
  processPaymentId: string | undefined;

  /**
   * The ARN of the payment manager.
   *
   * @public
   */
  paymentManagerArn: string | undefined;

  /**
   * The ID of the payment session used.
   *
   * @public
   */
  paymentSessionId: string | undefined;

  /**
   * The ID of the payment instrument used. For the `AWS_BILLING_X402` payment type, this is the service-managed instrument ID
   * `aws.agentcorepayments.awsbilling.v1`.
   *
   * @public
   */
  paymentInstrumentId: string | undefined;

  /**
   * The type of payment processed.
   *
   * @public
   */
  paymentType: PaymentType | undefined;

  /**
   * The status of the payment.
   *
   * @public
   */
  status: PaymentStatus | undefined;

  /**
   * The payment output details specific to the payment type.
   *
   * @public
   */
  paymentOutput: PaymentOutput | undefined;

  /**
   * The timestamp when the payment was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the payment was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface SearchRegistryRecordsRequest {
  /**
   * The search query to find matching registry records.
   *
   * @public
   */
  searchQuery: string | undefined;

  /**
   * The list of registry identifiers to search within. Currently, you can specify exactly one registry identifier. You can provide either
   * the full Amazon Web Services Resource Name (ARN) or the 12-character alphanumeric registry ID.
   *
   * @public
   */
  registryIds: string[] | undefined;

  /**
   * The maximum number of records to return in a single call. Valid values are 1 through 20. The default value is 10.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A metadata filter expression to narrow search results. Uses structured JSON operators including field-level operators (`$eq`, `$ne`,
   * `$in`) and logical operators (`$and`, `$or`) on filterable fields (`name`, `descriptorType`, `version`). For example, to filter by
   * descriptor type: `\{"descriptorType": \{"$eq": "MCP"\}\}`. To combine filters:
   * `\{"$and": [\{"descriptorType": \{"$eq": "MCP"\}\}, \{"name": \{"$eq": "my-tool"\}\}]\}`.
   *
   * @public
   */
  filters?: __DocumentType | undefined;
}

/**
 * A custom descriptor configuration for a registry record.
 *
 * @public
 */
export interface CustomDescriptor {
  /**
   * The inline content of the custom descriptor.
   *
   * @public
   */
  inlineContent?: string | undefined;
}

/**
 * The MCP server definition with a schema version and inline content. The `schemaVersion` identifies the version of the MCP server
 * configuration schema.
 *
 * @public
 */
export interface ServerDefinition {
  /**
   * The schema version of the MCP server configuration. The schema version identifies the format of the server definition content.
   *
   * @public
   */
  schemaVersion?: string | undefined;

  /**
   * The inline content of the server definition.
   *
   * @public
   */
  inlineContent?: string | undefined;
}

/**
 * The MCP tools definition with a protocol version and inline content. The `protocolVersion` identifies the MCP protocol version that the
 * tools conform to. This differs from `schemaVersion` in the server definition, which identifies the server configuration schema format.
 *
 * @public
 */
export interface ToolsDefinition {
  /**
   * The MCP protocol version that the tools conform to. This differs from the `schemaVersion` field in the server definition, which
   * identifies the server configuration schema format.
   *
   * @public
   */
  protocolVersion?: string | undefined;

  /**
   * The inline content of the tools definition.
   *
   * @public
   */
  inlineContent?: string | undefined;
}

/**
 * The MCP (Model Context Protocol) descriptor configuration for a registry record. Contains the server definition and tools definition.
 *
 * @public
 */
export interface McpDescriptor {
  /**
   * The MCP server definition that describes the server configuration.
   *
   * @public
   */
  server: ServerDefinition | undefined;

  /**
   * The MCP tools definition that describes the available tools.
   *
   * @public
   */
  tools: ToolsDefinition | undefined;
}

/**
 * Contains the descriptor configuration for a registry record. Only the field that matches the record's `descriptorType` is populated.
 *
 * @public
 */
export interface Descriptors {
  /**
   * The MCP (Model Context Protocol) descriptor configuration. Populated when the record's `descriptorType` is `MCP`.
   *
   * @public
   */
  mcp?: McpDescriptor | undefined;

  /**
   * The A2A (Agent-to-Agent) descriptor configuration. Populated when the record's `descriptorType` is `A2A`.
   *
   * @public
   */
  a2a?: A2aDescriptor | undefined;

  /**
   * The custom descriptor configuration. Populated when the record's `descriptorType` is `CUSTOM`.
   *
   * @public
   */
  custom?: CustomDescriptor | undefined;

  /**
   * The agent skills descriptor configuration. Populated when the record's `descriptorType` is `AGENT_SKILLS`.
   *
   * @public
   */
  agentSkills?: AgentSkillsDescriptor | undefined;
}

/**
 * Summary information about a registry record.
 *
 * @public
 */
export interface RegistryRecordSummary {
  /**
   * The Amazon Resource Name (ARN) of the registry that this record belongs to.
   *
   * @public
   */
  registryArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the registry record.
   *
   * @public
   */
  recordArn: string | undefined;

  /**
   * The unique identifier of the registry record.
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The name of the registry record.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A description of the registry record.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The type of descriptor associated with this registry record.
   *
   * @public
   */
  descriptorType: DescriptorType | undefined;

  /**
   * The descriptor configurations for this registry record.
   *
   * @public
   */
  descriptors: Descriptors | undefined;

  /**
   * The version of the registry record.
   *
   * @public
   */
  version: string | undefined;

  /**
   * The current status of the registry record.
   *
   * @public
   */
  status: RegistryRecordStatus | undefined;

  /**
   * The date and time when the registry record was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the registry record was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface SearchRegistryRecordsResponse {
  /**
   * The list of registry records that match the search query, ordered by relevance.
   *
   * @public
   */
  registryRecords: RegistryRecordSummary[] | undefined;
}
