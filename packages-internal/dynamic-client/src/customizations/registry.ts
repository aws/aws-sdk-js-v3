import type { RuntimeTypecheckOptions } from "@smithy/typecheck";
import type { Pluggable } from "@smithy/types";

import { selectAuthSchemes, SIGV4, SIGV4A } from "../auth/authSchemeSelection";
import { setEndpointPlugin } from "../endpoint/lazyEndpointPlugin";
import { clientEndpointParameterDefaults } from "../endpoint/endpointParameters";
import type { ProtocolSettings } from "../protocol/selectProtocol";
import type { ClientProtocolCtor, ProtocolCandidate } from "../protocol/types";
import { hasTrait, type ModelQueries, type OperationView } from "./ModelQueries";
import { platform } from "./platform";
import type { CustomizationDefinition, LoadedCustomization, SelectedCustomizations } from "./types";

/**
 * @internal
 */
export interface RegistryInputs {
  protocol: ProtocolCandidate;
  protocolSettings: ProtocolSettings;
  typecheck: RuntimeTypecheckOptions;
}

/**
 * Selects the customizations that apply to a model. Nothing is imported here.
 *
 * @internal
 */
export function selectCustomizations(model: ModelQueries, inputs: RegistryInputs): SelectedCustomizations {
  const definitions = createDefinitions(inputs);
  const operations: SelectedCustomizations["operations"] = {};
  const selectedByOperation = new Set<string>();

  for (const operation of model.operations) {
    const entries: { id: string; args: unknown }[] = [];
    for (const id of OPERATION_ORDER) {
      const args = definitions.find((definition) => definition.id === id)?.operation?.(model, operation);
      if (args) {
        entries.push({ id, args });
        selectedByOperation.add(id);
      }
    }
    operations[operation.name] = entries;
  }

  const load: SelectedCustomizations["load"] = [];
  for (const definition of definitions) {
    const args = definition.client ? definition.client(model) : undefined;
    if (args || selectedByOperation.has(definition.id)) {
      load.push({ definition, client: !!args, args });
    }
  }
  const scopes = definitions.flatMap(({ id, client, operation }) => [
    ...(client ? [id + ":client"] : []),
    ...(operation ? [id + ":operation"] : []),
  ]);
  return { load, operations, scopes };
}

/**
 * The order of operation plugins in the generated `_mw` functions.
 *
 * @internal
 */
const OPERATION_ORDER = [
  "eventStream",
  "webSocket",
  "transcribeStreaming",
  "flexibleChecksums",
  "s3",
  "route53",
  "sqs",
  "longPoll",
  "s3Control",
  "checksumRequired",
  "compression",
  "endpointDiscovery",
  "rdsCrossRegion",
  "ec2CopySnapshot",
  "machineLearning",
];

/**
 * `AddOmitRetryHeadersDependency.SERVICE_IDS`.
 *
 * @internal
 */
const OMIT_RETRY_HEADERS_SERVICES = ["ConnectParticipant", "DataBrew", "IoT", "Kinesis Video Signaling"];

/**
 * `AddWebsocketPlugin.getPluginFunctionParams`.
 *
 * @internal
 */
const WEBSOCKET_HEADER_PREFIXES: Record<string, string> = {
  "Transcribe Streaming": "x-amzn-transcribe-",
  RekognitionStreaming: "x-amz-rekognition-streaming-liveness-",
  "Bedrock Runtime": "x-amz-bedrock-",
};

/**
 * `AddRetryCustomizations.isLongPoll`. The operation name is the only condition.
 *
 * @internal
 */
const LONG_POLL_OPERATIONS: Record<string, string[]> = {
  SQS: ["ReceiveMessage"],
  SWF: ["PollForActivityTask", "PollForDecisionTask"],
  SFN: ["GetActivityTask"],
  Kinesis: ["ReceiveQueueRecords", "ReceiveDeadLetterQueueRecords"],
};

/**
 * `AddCrossRegionCopyingPlugin.PRESIGNED_URL_OPERATIONS_MAP`. The operation name
 * is the only condition.
 *
 * @internal
 */
const CROSS_REGION_PRESIGNED_URL_OPERATIONS: Record<string, string[]> = {
  RDS: [
    "CopyDBClusterSnapshot",
    "CreateDBCluster",
    "CopyDBSnapshot",
    "CreateDBInstanceReadReplica",
    "StartDBInstanceAutomatedBackupsReplication",
  ],
  DocDB: ["CopyDBClusterSnapshot"],
  Neptune: ["CopyDBClusterSnapshot", "CreateDBCluster"],
};

/**
 * `AddServiceCustomizationPlugins.ROUTE_53_ID_MEMBERS`.
 *
 * @internal
 */
const ROUTE_53_ID_MEMBERS = ["DelegationSetId", "HostedZoneId", "Id"];

/**
 * `AddS3Config.SSEC_INPUT_KEYS`.
 *
 * @internal
 */
const SSEC_INPUT_KEYS = ["SSECustomerKey", "CopySourceSSECustomerKey"];

/**
 * Definitions in the config resolution and client plugin order of the generated
 * clients.
 *
 * @internal
 */
function createDefinitions(inputs: RegistryInputs): CustomizationDefinition[] {
  const { protocol, protocolSettings, typecheck } = inputs;
  const always = () => true;
  const sdkIdIs =
    (...sdkIds: string[]) =>
    (model: ModelQueries) =>
      sdkIds.includes(model.sdkId);
  const plugin =
    (getPlugin: (config: any) => Pluggable<any, any>): LoadedCustomization["getPlugin"] =>
    (config) =>
      getPlugin(config);

  return [
    {
      id: "runtimeDefaults",
      client: always,
      load: async ({ model }) => {
        const [serde, checksum, protocols, client, handler] = await Promise.all([
          imports.smithyCoreSerde(),
          imports.smithyCoreChecksum(),
          imports.smithyCoreProtocols(),
          imports.smithyCoreClient(),
          platform.requestHandler(),
        ]);
        return {
          resolveConfig: (config) => ({
            ...config,
            runtime: config.runtime ?? platform.runtime,
            apiVersion: config.apiVersion ?? model.service.version ?? "1.0",
            serviceId: config.serviceId ?? model.sdkId,
            sha256: config.sha256 ?? checksum.Sha256,
            requestHandler: config.requestHandler ?? handler.createRequestHandler(),
            bodyLengthChecker: config.bodyLengthChecker ?? serde.calculateBodyLength,
            streamCollector: config.streamCollector ?? handler.streamCollector,
            useFipsEndpoint: config.useFipsEndpoint ?? false,
            useDualstackEndpoint: config.useDualstackEndpoint ?? false,
            base64Decoder: config.base64Decoder ?? serde.fromBase64,
            base64Encoder: config.base64Encoder ?? serde.toBase64,
            utf8Decoder: config.utf8Decoder ?? serde.fromUtf8,
            utf8Encoder: config.utf8Encoder ?? serde.toUtf8,
            urlParser: config.urlParser ?? protocols.parseUrl,
            disableHostPrefix: config.disableHostPrefix ?? false,
            logger: config.logger ?? new client.NoOpLogger(),
          }),
        };
      },
    },
    {
      // AddSdkStreamMixinDependency
      id: "sdkStreamMixin",
      client: (model) => model.anyOperation((operation) => model.hasStreamingBlobOutput(operation)),
      load: async () => {
        const { sdkStreamMixin } = await imports.smithyCoreSerde();
        return { resolveConfig: (config) => ({ ...config, sdkStreamMixin: config.sdkStreamMixin ?? sdkStreamMixin }) };
      },
    },
    {
      id: "protocol",
      client: always,
      load: async () => {
        const Protocol = await protocol.load();
        return {
          resolveConfig: (config) => {
            const selected = config.protocol ?? Protocol;
            const settings = config.protocolSettings ?? protocolSettings;
            return {
              ...config,
              protocol: typeof selected === "function" ? new (selected as ClientProtocolCtor)(settings) : selected,
              protocolSettings: settings,
            };
          },
        };
      },
    },
    {
      // EndpointsV2Generator: resolveClientEndpointParameters
      id: "endpointParameters",
      client: (model) => ({
        defaults: clientEndpointParameterDefaults(model),
        hasClientContextParams: hasTrait(model.service, "smithy.rules#clientContextParams"),
      }),
      load: async ({ args }) => ({
        resolveConfig: (config) => {
          const resolved: Record<string, any> = { ...config };
          for (const key in args.defaults) {
            resolved[key] ??= args.defaults[key];
          }
          if (args.hasClientContextParams) {
            resolved.clientContextParams ??= {};
          }
          return resolved;
        },
      }),
    },
    {
      // AddAccountIdEndpointModeRuntimeConfig
      id: "accountIdEndpointMode",
      client: (model) => "AccountIdEndpointMode" in model.endpointParameters(),
      load: async () => {
        const { DEFAULT_ACCOUNT_ID_ENDPOINT_MODE, resolveAccountIdEndpointModeConfig } =
          await imports.awsCoreAccountIdEndpoint();
        return {
          resolveConfig: (config) =>
            resolveAccountIdEndpointModeConfig({
              ...config,
              accountIdEndpointMode:
                config.accountIdEndpointMode ?? (() => Promise.resolve(DEFAULT_ACCOUNT_ID_ENDPOINT_MODE)),
            } as any) as Record<string, any>,
        };
      },
    },
    {
      id: "schemaSerde",
      client: always,
      load: async () => {
        const { getSchemaSerdePlugin } = await imports.smithyCoreSchema();
        return { getPlugin: plugin(getSchemaSerdePlugin) };
      },
    },
    {
      id: "userAgent",
      client: always,
      load: async () => {
        const [awsClient, { clientVersion }] = await Promise.all([imports.awsCoreClient(), imports.userAgent()]);
        return {
          resolveConfig: (config) =>
            awsClient.resolveUserAgentConfig({
              ...config,
              defaultUserAgentProvider:
                config.defaultUserAgentProvider ??
                awsClient.createDefaultUserAgentProvider({ serviceId: config.serviceId, clientVersion }),
            } as any) as Record<string, any>,
          getPlugin: plugin(awsClient.getUserAgentPlugin),
        };
      },
    },
    {
      // AddHttpChecksumDependency
      id: "flexibleChecksums",
      client: (model) => model.anyOperation((operation) => hasTrait(operation, "aws.protocols#httpChecksum")),
      operation: (model, operation) => flexibleChecksumsArgs(model, operation),
      load: async () => {
        const [flexibleChecksums, sha, checksum, serde] = await Promise.all([
          imports.flexibleChecksums(),
          imports.sha(),
          imports.smithyCoreChecksum(),
          imports.smithyCoreSerde(),
        ]);
        return {
          resolveConfig: (config) =>
            flexibleChecksums.resolveFlexibleChecksumsConfig({
              ...config,
              md5: config.md5 ?? checksum.Md5,
              sha1: config.sha1 ?? sha.Sha1,
              streamHasher: config.streamHasher ?? streamHasherOf(checksum),
              getAwsChunkedEncodingStream: config.getAwsChunkedEncodingStream ?? serde.getAwsChunkedEncodingStream,
            } as any) as Record<string, any>,
          getOperationPlugins: (config, args) => [flexibleChecksums.getFlexibleChecksumsPlugin(config as any, args)],
        };
      },
    },
    {
      // AddOmitRetryHeadersDependency
      id: "omitRetryHeaders",
      client: sdkIdIs(...OMIT_RETRY_HEADERS_SERVICES),
      load: async () => {
        const { getOmitRetryHeadersPlugin } = await imports.smithyCoreRetry();
        return { getPlugin: plugin(getOmitRetryHeadersPlugin) };
      },
    },
    {
      // AddRetryCustomizations: DynamoDB retry defaults.
      id: "retry",
      client: (model) =>
        ["DynamoDB", "DynamoDB Streams"].includes(model.sdkId)
          ? { maxAttempts: 4, options: { defaultBaseDelay: 25, defaultMaxAttempts: 4 } }
          : {},
      load: async ({ args }) => {
        const { getRetryPlugin, resolveRetryConfig } = await imports.smithyCoreRetry();
        return {
          resolveConfig: (config) =>
            resolveRetryConfig(
              { ...config, maxAttempts: config.maxAttempts ?? args.maxAttempts } as any,
              args.options
            ) as Record<string, any>,
          getPlugin: plugin(getRetryPlugin),
        };
      },
    },
    {
      id: "contentLength",
      client: always,
      load: async () => {
        const { getContentLengthPlugin } = await imports.smithyCoreProtocols();
        return { getPlugin: plugin(getContentLengthPlugin) };
      },
    },
    {
      id: "region",
      client: always,
      load: async () => {
        const { resolveRegionConfig } = await imports.smithyCoreConfig();
        return { resolveConfig: (config) => resolveRegionConfig(config as any) as Record<string, any> };
      },
    },
    {
      id: "hostHeader",
      client: always,
      load: async () => {
        const { getHostHeaderPlugin, resolveHostHeaderConfig } = await imports.awsCoreClient();
        return {
          resolveConfig: (config) => resolveHostHeaderConfig(config as any) as Record<string, any>,
          getPlugin: plugin(getHostHeaderPlugin),
        };
      },
    },
    {
      id: "logger",
      client: always,
      load: async () => {
        const { getLoggerPlugin } = await imports.awsCoreClient();
        return { getPlugin: plugin(getLoggerPlugin) };
      },
    },
    {
      id: "recursionDetection",
      client: always,
      load: async () => {
        const { getRecursionDetectionPlugin } = await imports.awsCoreClient();
        return { getPlugin: plugin(getRecursionDetectionPlugin) };
      },
    },
    {
      id: "endpoint",
      client: always,
      load: async ({ model }) => {
        const [endpoints, awsClient, { buildEndpointProvider }] = await Promise.all([
          imports.smithyCoreEndpoints(),
          imports.awsCoreClient(),
          imports.endpointProvider(),
        ]);
        endpoints.customEndpointFunctions.aws = awsClient.awsEndpointFunctions;
        setEndpointPlugin(endpoints.getEndpointPlugin);
        const endpointProvider = await buildEndpointProvider(model.service);
        return {
          resolveConfig: (config) =>
            endpoints.resolveEndpointConfig({
              ...config,
              endpointProvider: config.endpointProvider ?? endpointProvider,
            } as any) as Record<string, any>,
        };
      },
    },
    {
      // AddEventStreamDependency
      id: "eventStreamSerde",
      client: (model) =>
        model.anyOperation(
          (operation) => model.hasEventStreamInput(operation) || model.hasEventStreamOutput(operation)
        ),
      load: async () => {
        const { eventStreamSerdeProvider, resolveEventStreamSerdeConfig } = await imports.smithyCoreEventStreams();
        return {
          resolveConfig: (config) =>
            resolveEventStreamSerdeConfig({
              ...config,
              eventStreamSerdeProvider: config.eventStreamSerdeProvider ?? eventStreamSerdeProvider,
            } as any) as Record<string, any>,
        };
      },
    },
    {
      // AddSqsDependency
      id: "sqs",
      client: sdkIdIs("SQS"),
      operation: (model, operation) =>
        model.sdkId === "SQS" &&
        ({ SendMessage: "send", SendMessageBatch: "sendBatch", ReceiveMessage: "receive" } as Record<string, string>)[
          operation.name
        ],
      load: async () => {
        const [sqs, checksum] = await Promise.all([imports.sqs(), imports.smithyCoreChecksum()]);
        return {
          resolveConfig: (config) =>
            sqs.resolveQueueUrlConfig({ ...config, md5: config.md5 ?? checksum.Md5 } as any) as Record<string, any>,
          getPlugin: plugin(sqs.getQueueUrlPlugin),
          getOperationPlugins: (config, args) => [
            args === "send"
              ? sqs.getSendMessagePlugin(config as any)
              : args === "sendBatch"
                ? sqs.getSendMessageBatchPlugin(config as any)
                : sqs.getReceiveMessagePlugin(config as any),
          ],
        };
      },
    },
    {
      // AddS3ControlDependency. Arnable operations are identified by name only.
      id: "s3Control",
      client: sdkIdIs("S3 Control"),
      operation: (model, operation) =>
        model.sdkId === "S3 Control" &&
        (["CreateBucket", "ListRegionalBuckets"].includes(operation.name) ? "redirectFromPostId" : "processArnables"),
      load: async ({ model, schemas }) => {
        const [s3Control, { preprocessS3ControlSchemas }] = await Promise.all([
          imports.s3Control(),
          imports.s3ControlModelPreprocessing(),
        ]);
        preprocessOnce(schemas, () => preprocessS3ControlSchemas(model, schemas));
        return {
          resolveConfig: (config) =>
            s3Control.resolveS3ControlConfig({
              ...config,
              signingEscapePath: config.signingEscapePath ?? false,
            } as any) as Record<string, any>,
          getPlugin: plugin(s3Control.getHostPrefixDeduplicationPlugin),
          getOperationPlugins: (config, args) => [
            args === "processArnables"
              ? s3Control.getProcessArnablesPlugin(config as any)
              : s3Control.getRedirectFromPostIdPlugin(config as any),
          ],
        };
      },
    },
    {
      // AddServiceCustomizationPlugins
      id: "apiGateway",
      client: sdkIdIs("API Gateway"),
      load: async () => {
        const { getAcceptHeaderPlugin } = await imports.apiGateway();
        return { getPlugin: plugin(getAcceptHeaderPlugin) };
      },
    },
    {
      // AddServiceCustomizationPlugins
      id: "glacier",
      client: sdkIdIs("Glacier"),
      load: async () => {
        const [{ getGlacierPlugin }, bodyChecksumGenerator] = await Promise.all([
          imports.glacier(),
          platform.bodyChecksumGenerator(),
        ]);
        return {
          resolveConfig: (config) => ({
            ...config,
            bodyChecksumGenerator: config.bodyChecksumGenerator ?? bodyChecksumGenerator,
          }),
          getPlugin: plugin(getGlacierPlugin),
        };
      },
    },
    {
      id: "auth",
      client: (model) => selectAuthSchemes(model),
      load: async ({ args }) => {
        const usesSigV4A = args.used.includes(SIGV4A);
        const usesSigV4 = usesSigV4A || args.used.includes(SIGV4);
        const [{ loadAuthSchemes }, credentialDefaultProvider, multiRegion] = await Promise.all([
          imports.authSchemes(),
          usesSigV4 ? platform.credentialDefaultProvider() : undefined,
          usesSigV4A ? imports.signatureV4MultiRegion() : undefined,
        ]);
        const loaded = loadAuthSchemes(args, credentialDefaultProvider, () =>
          multiRegion ? multiRegion.SignatureV4MultiRegion.sigv4aDependency() : "none"
        );
        return {
          ...loaded,
          resolveConfig: (config, instance) =>
            loaded.resolveConfig!(
              { ...config, signerConstructor: config.signerConstructor ?? multiRegion?.SignatureV4MultiRegion },
              instance
            ),
        };
      },
    },
    {
      // AddEventStreamHandlingDependency, AddWebsocketPlugin (browser handler).
      id: "eventStream",
      client: (model) => model.anyOperation((operation) => model.hasEventStreamInput(operation)),
      operation: (model, operation) => model.hasEventStreamInput(operation),
      load: async ({ model }) => {
        const [eventStream, payloadHandlerProvider, client] = await Promise.all([
          imports.middlewareEventStream(),
          platform.eventStreamPayloadHandlerProvider(model.sdkId in WEBSOCKET_HEADER_PREFIXES),
          imports.smithyCoreClient(),
        ]);
        const unsupported = () => ({
          handle: client.invalidFunction("event stream request is not supported in browser."),
        });
        return {
          resolveConfig: (config) =>
            eventStream.resolveEventStreamConfig({
              ...config,
              eventStreamPayloadHandlerProvider:
                config.eventStreamPayloadHandlerProvider ?? payloadHandlerProvider ?? unsupported,
            } as any) as Record<string, any>,
          getOperationPlugins: (config) => [eventStream.getEventStreamPlugin(config as any)],
        };
      },
    },
    {
      // AddWebsocketPlugin
      id: "webSocket",
      client: (model) => WEBSOCKET_HEADER_PREFIXES[model.sdkId],
      operation: (model, operation) =>
        model.sdkId in WEBSOCKET_HEADER_PREFIXES &&
        model.hasEventStreamInput(operation) && { headerPrefix: WEBSOCKET_HEADER_PREFIXES[model.sdkId] },
      load: async () => {
        const webSocket = await imports.middlewareWebSocket();
        return {
          resolveConfig: (config, { userConfig }) =>
            webSocket.resolveWebSocketConfig({
              ...config,
              requestHandler:
                !userConfig.requestHandler && platform.wrapsWebSocketHandler
                  ? webSocket.WebSocketFetchHandler.create({}, config.requestHandler)
                  : config.requestHandler,
            } as any) as Record<string, any>,
          getOperationPlugins: (config, args) => [webSocket.getWebSocketPlugin(config as any, args)],
        };
      },
    },
    {
      // AddTranscribeStreamingDependency
      id: "transcribeStreaming",
      operation: (model, operation) => model.sdkId === "Transcribe Streaming" && model.hasEventStreamInput(operation),
      load: async () => {
        const { getTranscribeStreamingPlugin } = await imports.transcribeStreaming();
        return { getOperationPlugins: (config) => [getTranscribeStreamingPlugin(config as any)] };
      },
    },
    {
      // AddCompressionDependency
      id: "compression",
      client: (model) => model.anyOperation((operation) => hasTrait(operation, "smithy.api#requestCompression")),
      operation: (model, operation) =>
        hasTrait(operation, "smithy.api#requestCompression") && {
          encodings: (operation.traits["smithy.api#requestCompression"] as { encodings: string[] }).encodings,
        },
      load: async () => {
        const compression = await imports.compression();
        return {
          resolveConfig: (config) =>
            compression.resolveCompressionConfig({
              ...config,
              disableRequestCompression:
                config.disableRequestCompression ?? compression.DEFAULT_DISABLE_REQUEST_COMPRESSION,
              requestMinCompressionSizeBytes:
                config.requestMinCompressionSizeBytes ?? compression.DEFAULT_NODE_REQUEST_MIN_COMPRESSION_SIZE_BYTES,
            } as any) as Record<string, any>,
          getOperationPlugins: (config, args) => [compression.getCompressionPlugin(config as any, args)],
        };
      },
    },
    {
      // AddEndpointDiscoveryPlugin
      id: "endpointDiscovery",
      client: (model) =>
        (model.serviceTraits["aws.api#clientEndpointDiscovery"] as { operation: string } | undefined)?.operation,
      operation: (model, operation) => endpointDiscoveryArgs(model, operation),
      load: async ({ args, commands }) => {
        const endpointDiscovery = await imports.endpointDiscovery();
        const discoveryCommand = args ? commands[args.split("#")[1] + "Command"] : undefined;
        return {
          resolveConfig: (config) =>
            endpointDiscovery.resolveEndpointDiscoveryConfig(
              {
                ...config,
                endpointDiscoveryEnabledProvider:
                  config.endpointDiscoveryEnabledProvider ?? (() => Promise.resolve(undefined)),
              } as any,
              { endpointDiscoveryCommandCtor: discoveryCommand as any }
            ) as Record<string, any>,
          getOperationPlugins: (config, args, { clientStack, options }) => [
            endpointDiscovery.getEndpointDiscoveryPlugin(config as any, {
              clientStack,
              options,
              isDiscoveredEndpointRequired: args.isDiscoveredEndpointRequired,
            }),
          ],
        };
      },
    },
    {
      // AddChecksumRequiredDependency
      id: "checksumRequired",
      client: (model) => model.anyOperation((operation) => hasTrait(operation, "smithy.api#httpChecksumRequired")),
      operation: (model, operation) => hasTrait(operation, "smithy.api#httpChecksumRequired"),
      load: async () => {
        const [{ getApplyMd5BodyChecksumPlugin }, checksum] = await Promise.all([
          imports.applyBodyChecksum(),
          imports.smithyCoreChecksum(),
        ]);
        return {
          resolveConfig: (config) => ({
            ...config,
            md5: config.md5 ?? checksum.Md5,
            streamHasher: config.streamHasher ?? streamHasherOf(checksum),
          }),
          getOperationPlugins: (config) => [getApplyMd5BodyChecksumPlugin(config as any)],
        };
      },
    },
    {
      // AddS3Config
      id: "s3",
      client: sdkIdIs("S3"),
      operation: (model, operation) => model.sdkId === "S3" && s3OperationPlugins(model, operation),
      load: async ({ commands, model, schemas }) => {
        const [s3, { preprocessS3Schemas }] = await Promise.all([imports.s3(), imports.s3ModelPreprocessing()]);
        preprocessOnce(schemas, () => preprocessS3Schemas(model, schemas));
        return {
          resolveConfig: (config, { client }) =>
            s3.resolveS3Config({ ...config, signingEscapePath: config.signingEscapePath ?? false } as any, {
              session: [() => client as any, commands.CreateSessionCommand as any],
            }) as Record<string, any>,
          getPlugin: (config) => ({
            applyToStack: (stack) => {
              for (const pluggable of [
                s3.getValidateBucketNamePlugin(config as any),
                s3.getAddExpectContinuePlugin(config as any),
                s3.getRegionRedirectMiddlewarePlugin(config as any),
                s3.getS3ExpressPlugin(config as any),
                s3.getS3ExpressHttpSigningPlugin(config as any),
              ]) {
                pluggable.applyToStack(stack);
              }
            },
          }),
          getOperationPlugins: (config, args: string[]) =>
            args.map((name) => {
              switch (name) {
                case "checkContentLengthHeader":
                  return s3.getCheckContentLengthHeaderPlugin(config as any);
                case "throw200Exceptions":
                  return s3.getThrow200ExceptionsPlugin(config as any);
                case "ssec":
                  return s3.getSsecPlugin(config as any);
                case "locationConstraint":
                  return s3.getLocationConstraintPlugin(config as any);
                default:
                  return s3.getS3ExpiresMiddlewarePlugin(config as any);
              }
            }),
        };
      },
    },
    {
      // AddServiceCustomizationPlugins (Route 53)
      id: "route53",
      operation: (model, operation) => {
        if (model.sdkId !== "Route 53") {
          return false;
        }
        const plugins: string[] = [];
        if (operation.name === "ChangeResourceRecordSets") {
          plugins.push("changeResourceRecordSets");
        }
        if (model.inputHasMember(operation, ROUTE_53_ID_MEMBERS)) {
          plugins.push("idNormalizer");
        }
        return plugins.length > 0 && plugins;
      },
      load: async () => {
        const route53 = await imports.route53();
        return {
          getOperationPlugins: (config, args: string[]) =>
            args.map((name) =>
              name === "changeResourceRecordSets"
                ? route53.getChangeResourceRecordSetsPlugin(config as any)
                : route53.getIdNormalizerPlugin(config as any)
            ),
        };
      },
    },
    {
      // AddRetryCustomizations
      id: "longPoll",
      operation: (model, operation) => LONG_POLL_OPERATIONS[model.sdkId]?.includes(operation.name),
      load: async () => {
        const { getLongPollPlugin } = await imports.awsCoreClient();
        return { getOperationPlugins: (config) => [getLongPollPlugin(config as any)] };
      },
    },
    {
      // AddCrossRegionCopyingPlugin
      id: "rdsCrossRegion",
      operation: (model, operation) => CROSS_REGION_PRESIGNED_URL_OPERATIONS[model.sdkId]?.includes(operation.name),
      load: async () => {
        const { getCrossRegionPresignedUrlPlugin } = await imports.rds();
        return { getOperationPlugins: (config) => [getCrossRegionPresignedUrlPlugin(config as any)] };
      },
    },
    {
      // AddServiceCustomizationPlugins (EC2)
      id: "ec2CopySnapshot",
      operation: (model, operation) => model.sdkId === "EC2" && operation.name === "CopySnapshot",
      load: async () => {
        const { getCopySnapshotPresignedUrlPlugin } = await imports.ec2();
        return { getOperationPlugins: (config) => [getCopySnapshotPresignedUrlPlugin(config as any)] };
      },
    },
    {
      // AddServiceCustomizationPlugins (Machine Learning)
      id: "machineLearning",
      operation: (model, operation) => model.sdkId === "Machine Learning" && operation.name === "Predict",
      load: async () => {
        const { getPredictEndpointPlugin } = await imports.machineLearning();
        return { getOperationPlugins: (config) => [getPredictEndpointPlugin(config as any)] };
      },
    },
    {
      id: "typecheck",
      client: always,
      load: async () => {
        const { getRuntimeTypecheckPlugin } = await imports.typecheck();
        return { getPlugin: (config) => getRuntimeTypecheckPlugin({ logger: config.logger, ...typecheck }) };
      },
    },
  ];
}

/**
 * `AddHttpChecksumDependency.getPluginFunctionParams`.
 *
 * @internal
 */
function flexibleChecksumsArgs(model: ModelQueries, operation: OperationView): Record<string, unknown> | undefined {
  const trait = operation.traits["aws.protocols#httpChecksum"] as
    | {
        requestChecksumRequired?: boolean;
        requestAlgorithmMember?: string;
        requestValidationModeMember?: string;
        responseAlgorithms?: string[];
      }
    | undefined;
  if (!trait) {
    return undefined;
  }
  const args: Record<string, unknown> = { requestChecksumRequired: !!trait.requestChecksumRequired };
  if (trait.requestAlgorithmMember) {
    const member = operation.input?.members?.[trait.requestAlgorithmMember];
    const httpHeader = member?.traits?.["smithy.api#httpHeader"] as string | undefined;
    args.requestAlgorithmMember = httpHeader
      ? { httpHeader, name: trait.requestAlgorithmMember }
      : { name: trait.requestAlgorithmMember };
  }
  if (trait.requestValidationModeMember) {
    args.requestValidationModeMember = trait.requestValidationModeMember;
    args.responseAlgorithms = trait.responseAlgorithms ?? [];
  }
  return args;
}

/**
 * `AddEndpointDiscoveryPlugin` operation predicate and plugin params.
 *
 * @internal
 */
function endpointDiscoveryArgs(
  model: ModelQueries,
  operation: OperationView
): { isDiscoveredEndpointRequired: boolean } | undefined {
  const trait = operation.traits["aws.api#clientDiscoveredEndpoint"] as { required?: boolean } | undefined;
  if (!trait) {
    return undefined;
  }
  const serviceHasDiscovery = model.hasServiceTrait("aws.api#clientEndpointDiscovery");
  const required = !!trait.required;
  if (serviceHasDiscovery ? required : !required) {
    return { isDiscoveredEndpointRequired: serviceHasDiscovery && required };
  }
  return undefined;
}

/**
 * `AddS3Config` operation predicates, in generated plugin order.
 *
 * @internal
 */
function s3OperationPlugins(model: ModelQueries, operation: OperationView): string[] | false {
  const plugins: string[] = [];
  if (operation.name === "PutObject") {
    plugins.push("checkContentLengthHeader");
  }
  // A HEAD response has no body to carry an error.
  if (operation.output && !isHeadOperation(operation) && !hasIncompatibleThrow200Payload(model, operation)) {
    plugins.push("throw200Exceptions");
  }
  if (model.inputHasMember(operation, SSEC_INPUT_KEYS)) {
    plugins.push("ssec");
  }
  if (operation.name === "CreateBucket") {
    plugins.push("locationConstraint");
  }
  if (model.outputHasMember(operation, ["Expires"])) {
    plugins.push("s3Expires");
  }
  return plugins.length > 0 && plugins;
}

/**
 * @internal
 */
function isHeadOperation(operation: OperationView): boolean {
  return (operation.traits["smithy.api#http"] as { method?: string } | undefined)?.method === "HEAD";
}

/**
 * The payload condition of the `AddS3Config` throw200Exceptions predicate.
 *
 * @internal
 */
function hasIncompatibleThrow200Payload(model: ModelQueries, operation: OperationView): boolean {
  return model.members(operation.output).some(([, member]) => {
    if (!hasTrait(member, "smithy.api#httpPayload")) {
      return false;
    }
    const target = model.target(member);
    const streaming = hasTrait(target, "smithy.api#streaming");
    return (streaming && (target?.type === "blob" || target?.type === "union")) || target?.type === "string";
  });
}

/**
 * Schemas already patched by a service model preprocessor.
 *
 * @internal
 */
const preprocessed = new WeakSet<object>();

/**
 * The schemas of one `createDynamicClient` call are shared by its clients, so
 * they are patched by the first client to load.
 *
 * @internal
 */
function preprocessOnce(schemas: object, patch: () => void): void {
  if (!preprocessed.has(schemas)) {
    preprocessed.add(schemas);
    patch();
  }
}

/**
 * @internal
 */
function streamHasherOf(checksum: { blobHasher: any; readableStreamHasher: any }): any {
  return platform.streamHasher(checksum);
}

/**
 * Deferred module imports. The cjs transpiler (`scripts/compilation/esm-to-cjs`)
 * accepts only a directly awaited `import()` of a string literal. Baseline
 * modules are reached through `./baseline` so that they are bundled together.
 *
 * @internal
 */
const imports = {
  baseline: async () => await import("./baseline.js"),
  smithyCoreClient: async () => (await imports.baseline()).smithyCoreClient,
  smithyCoreConfig: async () => (await imports.baseline()).smithyCoreConfig,
  smithyCoreEndpoints: async () => (await imports.baseline()).smithyCoreEndpoints,
  smithyCoreEventStreams: async () => await import("@smithy/core/event-streams"),
  smithyCoreChecksum: async () => (await imports.baseline()).smithyCoreChecksum,
  smithyCoreProtocols: async () => (await imports.baseline()).smithyCoreProtocols,
  smithyCoreRetry: async () => (await imports.baseline()).smithyCoreRetry,
  smithyCoreSchema: async () => (await imports.baseline()).smithyCoreSchema,
  smithyCoreSerde: async () => (await imports.baseline()).smithyCoreSerde,
  awsCoreClient: async () => (await imports.baseline()).awsCoreClient,
  awsCoreAccountIdEndpoint: async () => await import("@aws-sdk/core/account-id-endpoint"),
  flexibleChecksums: async () => await import("@aws-sdk/checksums/flexible-checksums"),
  sha: async () => await import("@aws-sdk/checksums/sha"),
  signatureV4MultiRegion: async () => await import("@aws-sdk/signature-v4-multi-region"),
  typecheck: async () => (await imports.baseline()).typecheck,
  middlewareEventStream: async () => await import("@aws-sdk/middleware-eventstream"),
  middlewareWebSocket: async () => await import("@aws-sdk/middleware-websocket"),
  transcribeStreaming: async () => await import("@aws-sdk/middleware-sdk-transcribe-streaming"),
  endpointDiscovery: async () => await import("@aws-sdk/middleware-endpoint-discovery"),
  compression: async () => await import("@smithy/middleware-compression"),
  applyBodyChecksum: async () => await import("@smithy/middleware-apply-body-checksum"),
  s3: async () => await import("@aws-sdk/middleware-sdk-s3/s3"),
  s3Control: async () => await import("@aws-sdk/middleware-sdk-s3/s3-control"),
  sqs: async () => await import("@aws-sdk/middleware-sdk-sqs"),
  route53: async () => await import("@aws-sdk/middleware-sdk-route53"),
  rds: async () => await import("@aws-sdk/middleware-sdk-rds"),
  ec2: async () => await import("@aws-sdk/middleware-sdk-ec2"),
  glacier: async () => await import("@aws-sdk/middleware-sdk-glacier"),
  apiGateway: async () => await import("@aws-sdk/middleware-sdk-api-gateway"),
  machineLearning: async () => await import("@aws-sdk/middleware-sdk-machinelearning"),
  endpointProvider: async () => (await imports.baseline()).endpointProvider,
  s3ModelPreprocessing: async () => await import("../model-preprocessing/s3.js"),
  s3ControlModelPreprocessing: async () => await import("../model-preprocessing/s3-control.js"),
  authSchemes: async () => (await imports.baseline()).authSchemes,
  userAgent: async () => (await imports.baseline()).userAgent,
};
