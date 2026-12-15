// smithy-typescript generated code
/* eslint-disable */
/**
 * Amazon DynamoDB
 *
 * Amazon DynamoDB Streams provides API actions for accessing streams and processing stream records. To learn more about application
 * development with Streams, see [Capturing Table Activity with DynamoDB
 * Streams](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html) in the Amazon DynamoDB Developer Guide.
 *
 * @packageDocumentation
 */
export * from "./DynamoDBStreamsClient";
export * from "./DynamoDBStreams";
export type { ClientInputEndpointParameters } from "./endpoint/EndpointParameters";
export type { RuntimeExtension } from "./runtimeExtensions";
export type { DynamoDBStreamsExtensionConfiguration } from "./extensionConfiguration";
export * from "./commands";
export { Command as $Command } from "@smithy/core/client";
export * from "./schemas/schemas_0";

export * from "./models/enums";
export * from "./models/errors";
export * from "./models/models_0";

export { DynamoDBStreamsServiceException } from "./models/DynamoDBStreamsServiceException";
