// smithy-typescript generated code
import { Client as __Client } from "@smithy/core/client";
import type { HttpHandlerOptions as __HttpHandlerOptions } from "@smithy/types";

import type {
  BatchExecuteStatementCommandInput,
  BatchExecuteStatementCommandOutput,
} from "./commands/BatchExecuteStatementCommand";
import type { BatchGetCommandInput, BatchGetCommandOutput } from "./commands/BatchGetCommand";
import type { BatchWriteCommandInput, BatchWriteCommandOutput } from "./commands/BatchWriteCommand";
import type { DeleteCommandInput, DeleteCommandOutput } from "./commands/DeleteCommand";
import type { DescribeExportCommandInput, DescribeExportCommandOutput } from "./commands/DescribeExportCommand";
import type { ExecuteStatementCommandInput, ExecuteStatementCommandOutput } from "./commands/ExecuteStatementCommand";
import type {
  ExecuteTransactionCommandInput,
  ExecuteTransactionCommandOutput,
} from "./commands/ExecuteTransactionCommand";
import type {
  ExportTableToPointInTimeCommandInput,
  ExportTableToPointInTimeCommandOutput,
} from "./commands/ExportTableToPointInTimeCommand";
import type { GetCommandInput, GetCommandOutput } from "./commands/GetCommand";
import type { PutCommandInput, PutCommandOutput } from "./commands/PutCommand";
import type { QueryCommandInput, QueryCommandOutput } from "./commands/QueryCommand";
import type { ScanCommandInput, ScanCommandOutput } from "./commands/ScanCommand";
import type { SearchVectorsCommandInput, SearchVectorsCommandOutput } from "./commands/SearchVectorsCommand";
import type { TransactGetCommandInput, TransactGetCommandOutput } from "./commands/TransactGetCommand";
import type { TransactWriteCommandInput, TransactWriteCommandOutput } from "./commands/TransactWriteCommand";
import type { UpdateCommandInput, UpdateCommandOutput } from "./commands/UpdateCommand";
import {
  DynamoDBClient,
  type DynamoDBClientConfig,
  type DynamoDBClientResolvedConfig,
  type ServiceInputTypes as __ServiceInputTypes,
  type ServiceOutputTypes as __ServiceOutputTypes,
} from "@aws-sdk/client-dynamodb";
import type { marshallOptions, unmarshallOptions } from "@aws-sdk/util-dynamodb";

/**
 * @public
 */
export { __Client };
/**
 * @public
 */
export type ServiceInputTypes =
  | __ServiceInputTypes
  | BatchExecuteStatementCommandInput
  | BatchGetCommandInput
  | BatchWriteCommandInput
  | DeleteCommandInput
  | DescribeExportCommandInput
  | ExecuteStatementCommandInput
  | ExecuteTransactionCommandInput
  | ExportTableToPointInTimeCommandInput
  | GetCommandInput
  | PutCommandInput
  | QueryCommandInput
  | ScanCommandInput
  | SearchVectorsCommandInput
  | TransactGetCommandInput
  | TransactWriteCommandInput
  | UpdateCommandInput;

/**
 * @public
 */
export type ServiceOutputTypes =
  | __ServiceOutputTypes
  | BatchExecuteStatementCommandOutput
  | BatchGetCommandOutput
  | BatchWriteCommandOutput
  | DeleteCommandOutput
  | DescribeExportCommandOutput
  | ExecuteStatementCommandOutput
  | ExecuteTransactionCommandOutput
  | ExportTableToPointInTimeCommandOutput
  | GetCommandOutput
  | PutCommandOutput
  | QueryCommandOutput
  | ScanCommandOutput
  | SearchVectorsCommandOutput
  | TransactGetCommandOutput
  | TransactWriteCommandOutput
  | UpdateCommandOutput;

/**
 * @public
 */
export type TranslateConfig = {
  marshallOptions?: marshallOptions;
  unmarshallOptions?: unmarshallOptions;
};

/**
 * @public
 */
export type DynamoDBDocumentClientResolvedConfig = DynamoDBClientResolvedConfig & {
  translateConfig?: TranslateConfig;
};

/**
 * The document client simplifies working with items in Amazon DynamoDB by
 * abstracting away the notion of attribute values. This abstraction annotates native
 * JavaScript types supplied as input parameters, as well as converts annotated
 * response data to native JavaScript types.
 *
 * ## Marshalling Input and Unmarshalling Response Data
 *
 * The document client affords developers the use of native JavaScript types
 * instead of `AttributeValue`s to simplify the JavaScript development
 * experience with Amazon DynamoDB. JavaScript objects passed in as parameters
 * are marshalled into `AttributeValue` shapes required by Amazon DynamoDB.
 * Responses from DynamoDB are unmarshalled into plain JavaScript objects
 * by the `DocumentClient`. The `DocumentClient` does not accept
 * `AttributeValue`s in favor of native JavaScript types.
 *
 * |          JavaScript Type          | DynamoDB AttributeValue |
 * | :-------------------------------: | ----------------------- |
 * |              String               | S                       |
 * |          Number / BigInt          | N                       |
 * |              Boolean              | BOOL                    |
 * |               null                | NULL                    |
 * |               Array               | L                       |
 * |              Object               | M                       |
 * |   Set\<Uint8Array, Blob, ...\>    | BS                      |
 * |       Set\<Number, BigInt\>       | NS                      |
 * |           Set\<String\>           | SS                      |
 * | Uint8Array, Buffer, File, Blob... | B                       |
 *
 * ### Example
 *
 * Here is an example list which is sent to DynamoDB client in an operation:
 *
 * ```json
 * { "L": [{ "NULL": true }, { "BOOL": false }, { "N": 1 }, { "S": "two" }] }
 * ```
 *
 * The DynamoDB document client abstracts the attribute values as follows in
 * both input and output:
 *
 * ```json
 * [null, false, 1, "two"]
 * ```
 *
 * @see {@link https://www.npmjs.com/package/@aws-sdk/client-dynamodb | @aws-sdk/client-dynamodb}
 *
 * @public
 */
export class DynamoDBDocumentClient extends __Client<__HttpHandlerOptions, ServiceInputTypes, ServiceOutputTypes, DynamoDBDocumentClientResolvedConfig> {
  readonly config: DynamoDBDocumentClientResolvedConfig;
  protected ownedClient?: DynamoDBClient;

  protected constructor(client: DynamoDBClient, translateConfig?: TranslateConfig) {
    super(client.config);
    this.config = client.config;
    this.config.translateConfig = translateConfig;
    this.middlewareStack = client.middlewareStack;
    if (this.config?.cacheMiddleware) {
      throw new Error(
        "@aws-sdk/lib-dynamodb - cacheMiddleware=true is not compatible with the" +
          " DynamoDBDocumentClient. This option must be set to false."
      );
    }
    /**
     * The code below checks for incompatibility between the supplied
     * DynamoDBClient and this DynamoDBDocumentClient.
     *
     * This can happen when the dependency graph is invalid, including
     * for example, a Lambda layer exposing certain packages being merged
     * with the Node.js Lambda provided JS SDK.
     *
     * This is not supported and we can only make a best-effort attempt
     * to repair the error if there is a 2nd client-dynamodb within the
     * dependency enclosure.
     */
    const middlewares = client.middlewareStack.identify?.() ?? [];
    const hasSerializer = middlewares.some((m) => m.includes?.("serializerMiddleware"));
    if (!hasSerializer) {
      const configuredLogger = this.config.logger;
      const logger =
        configuredLogger && !configuredLogger.constructor?.name.includes("NoOp")
          ? configuredLogger
          : console
      ;
      const substituteClient = new DynamoDBClient(Object.assign(
        {}, this.config, {
          defaultUserAgentProvider: undefined,
          retryStrategy: undefined,
          extensions: undefined
        } satisfies DynamoDBClientConfig
      ) as DynamoDBClientConfig);
      const substituteClientHasSerializer = substituteClient.middlewareStack
        .identify?.()
        .some((m) => m.includes?.("serializerMiddleware"));
      if (!substituteClientHasSerializer) {
        throw new Error(
          "@aws-sdk/lib-dynamodb - ERROR: incompatible version of DynamoDBClient given to DynamoDBDocumentClient. " +
            "Check @aws-sdk/lib-dynamodb package.json requirements."
        );
      }
      else {
        this.middlewareStack = substituteClient.middlewareStack;
        this.config = substituteClient.config;
        this.config.translateConfig = translateConfig;
        logger.warn(
          "@aws-sdk/lib-dynamodb - WARN: incompatible version of DynamoDBClient given to DynamoDBDocumentClient. " +
            "We have forwarded your client's configuration to a newer version of DynamoDBClient in " +
            "the dependency closure to instantiate DynamoDBDocumentClient."
        );
      }
    }
  }

  static from(client: DynamoDBClient, translateConfig?: TranslateConfig): DynamoDBDocumentClient;
  /**
   * Creates the client from config, using this package's own copy of
   * `@aws-sdk/client-dynamodb`. `destroy()` closes the client created here.
   *
   * @public
   *
   */
  static from(config?: DynamoDBClientConfig, translateConfig?: TranslateConfig): DynamoDBDocumentClient;
  static from(clientOrConfig: DynamoDBClient | DynamoDBClientConfig = {}, translateConfig?: TranslateConfig) {
    // Duck-typed so a client from another package copy still takes the client path.
    if (typeof (clientOrConfig as DynamoDBClient).send === "function") {
      return new DynamoDBDocumentClient(clientOrConfig as DynamoDBClient, translateConfig);
    }
    const client = new DynamoDBClient(clientOrConfig as DynamoDBClientConfig);
    const doc = new DynamoDBDocumentClient(client, translateConfig);
    doc.ownedClient = client;
    return doc;
  }

  destroy(): void {
    this.ownedClient?.destroy();
  }
}
