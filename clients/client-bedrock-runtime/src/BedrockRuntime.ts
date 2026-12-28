// smithy-typescript generated code
import { createAggregatedClient } from "@smithy/core/client";
import type {
  HttpHandlerOptions as __HttpHandlerOptions,
  ItemsPaginator,
  MetricsRecorder as __MetricsRecorder,
  PaginationConfiguration,
} from "@smithy/types";

import { BedrockRuntimeClient } from "./BedrockRuntimeClient";
import {
  type ApplyGuardrailCommandInput,
  type ApplyGuardrailCommandOutput,
  ApplyGuardrailCommand,
} from "./commands/ApplyGuardrailCommand";
import { type ConverseCommandInput, type ConverseCommandOutput, ConverseCommand } from "./commands/ConverseCommand";
import {
  type ConverseStreamCommandInput,
  type ConverseStreamCommandOutput,
  ConverseStreamCommand,
} from "./commands/ConverseStreamCommand";
import {
  type CountTokensCommandInput,
  type CountTokensCommandOutput,
  CountTokensCommand,
} from "./commands/CountTokensCommand";
import {
  type GetAsyncInvokeCommandInput,
  type GetAsyncInvokeCommandOutput,
  GetAsyncInvokeCommand,
} from "./commands/GetAsyncInvokeCommand";
import {
  type InvokeGuardrailChecksCommandInput,
  type InvokeGuardrailChecksCommandOutput,
  InvokeGuardrailChecksCommand,
} from "./commands/InvokeGuardrailChecksCommand";
import {
  type InvokeModelCommandInput,
  type InvokeModelCommandOutput,
  InvokeModelCommand,
} from "./commands/InvokeModelCommand";
import {
  type InvokeModelWithBidirectionalStreamCommandInput,
  type InvokeModelWithBidirectionalStreamCommandOutput,
  InvokeModelWithBidirectionalStreamCommand,
} from "./commands/InvokeModelWithBidirectionalStreamCommand";
import {
  type InvokeModelWithResponseStreamCommandInput,
  type InvokeModelWithResponseStreamCommandOutput,
  InvokeModelWithResponseStreamCommand,
} from "./commands/InvokeModelWithResponseStreamCommand";
import {
  type ListAsyncInvokesCommandInput,
  type ListAsyncInvokesCommandOutput,
  ListAsyncInvokesCommand,
} from "./commands/ListAsyncInvokesCommand";
import {
  type StartAsyncInvokeCommandInput,
  type StartAsyncInvokeCommandOutput,
  StartAsyncInvokeCommand,
} from "./commands/StartAsyncInvokeCommand";
import { paginateListAsyncInvokes } from "./pagination/ListAsyncInvokesPaginator";

const commands = {
  ApplyGuardrailCommand,
  ConverseCommand,
  ConverseStreamCommand,
  CountTokensCommand,
  GetAsyncInvokeCommand,
  InvokeGuardrailChecksCommand,
  InvokeModelCommand,
  InvokeModelWithBidirectionalStreamCommand,
  InvokeModelWithResponseStreamCommand,
  ListAsyncInvokesCommand,
  StartAsyncInvokeCommand,
};
const paginators = {
  paginateListAsyncInvokes,
};

/**
 * @public
 */
export interface BedrockRuntimeRequestOptions extends __HttpHandlerOptions {
  metricsRecorder?: __MetricsRecorder<unknown>;
}

export interface BedrockRuntime {
  /**
   * @see {@link ApplyGuardrailCommand}
   */
  applyGuardrail(
    args: ApplyGuardrailCommandInput,
    options?: BedrockRuntimeRequestOptions
  ): Promise<ApplyGuardrailCommandOutput>;
  applyGuardrail(
    args: ApplyGuardrailCommandInput,
    cb: (err: any, data?: ApplyGuardrailCommandOutput) => void
  ): void;
  applyGuardrail(
    args: ApplyGuardrailCommandInput,
    options: BedrockRuntimeRequestOptions,
    cb: (err: any, data?: ApplyGuardrailCommandOutput) => void
  ): void;

  /**
   * @see {@link ConverseCommand}
   */
  converse(
    args: ConverseCommandInput,
    options?: BedrockRuntimeRequestOptions
  ): Promise<ConverseCommandOutput>;
  converse(
    args: ConverseCommandInput,
    cb: (err: any, data?: ConverseCommandOutput) => void
  ): void;
  converse(
    args: ConverseCommandInput,
    options: BedrockRuntimeRequestOptions,
    cb: (err: any, data?: ConverseCommandOutput) => void
  ): void;

  /**
   * @see {@link ConverseStreamCommand}
   */
  converseStream(
    args: ConverseStreamCommandInput,
    options?: BedrockRuntimeRequestOptions
  ): Promise<ConverseStreamCommandOutput>;
  converseStream(
    args: ConverseStreamCommandInput,
    cb: (err: any, data?: ConverseStreamCommandOutput) => void
  ): void;
  converseStream(
    args: ConverseStreamCommandInput,
    options: BedrockRuntimeRequestOptions,
    cb: (err: any, data?: ConverseStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link CountTokensCommand}
   */
  countTokens(
    args: CountTokensCommandInput,
    options?: BedrockRuntimeRequestOptions
  ): Promise<CountTokensCommandOutput>;
  countTokens(
    args: CountTokensCommandInput,
    cb: (err: any, data?: CountTokensCommandOutput) => void
  ): void;
  countTokens(
    args: CountTokensCommandInput,
    options: BedrockRuntimeRequestOptions,
    cb: (err: any, data?: CountTokensCommandOutput) => void
  ): void;

  /**
   * @see {@link GetAsyncInvokeCommand}
   */
  getAsyncInvoke(
    args: GetAsyncInvokeCommandInput,
    options?: BedrockRuntimeRequestOptions
  ): Promise<GetAsyncInvokeCommandOutput>;
  getAsyncInvoke(
    args: GetAsyncInvokeCommandInput,
    cb: (err: any, data?: GetAsyncInvokeCommandOutput) => void
  ): void;
  getAsyncInvoke(
    args: GetAsyncInvokeCommandInput,
    options: BedrockRuntimeRequestOptions,
    cb: (err: any, data?: GetAsyncInvokeCommandOutput) => void
  ): void;

  /**
   * @see {@link InvokeGuardrailChecksCommand}
   */
  invokeGuardrailChecks(
    args: InvokeGuardrailChecksCommandInput,
    options?: BedrockRuntimeRequestOptions
  ): Promise<InvokeGuardrailChecksCommandOutput>;
  invokeGuardrailChecks(
    args: InvokeGuardrailChecksCommandInput,
    cb: (err: any, data?: InvokeGuardrailChecksCommandOutput) => void
  ): void;
  invokeGuardrailChecks(
    args: InvokeGuardrailChecksCommandInput,
    options: BedrockRuntimeRequestOptions,
    cb: (err: any, data?: InvokeGuardrailChecksCommandOutput) => void
  ): void;

  /**
   * @see {@link InvokeModelCommand}
   */
  invokeModel(
    args: InvokeModelCommandInput,
    options?: BedrockRuntimeRequestOptions
  ): Promise<InvokeModelCommandOutput>;
  invokeModel(
    args: InvokeModelCommandInput,
    cb: (err: any, data?: InvokeModelCommandOutput) => void
  ): void;
  invokeModel(
    args: InvokeModelCommandInput,
    options: BedrockRuntimeRequestOptions,
    cb: (err: any, data?: InvokeModelCommandOutput) => void
  ): void;

  /**
   * @see {@link InvokeModelWithBidirectionalStreamCommand}
   */
  invokeModelWithBidirectionalStream(
    args: InvokeModelWithBidirectionalStreamCommandInput,
    options?: BedrockRuntimeRequestOptions
  ): Promise<InvokeModelWithBidirectionalStreamCommandOutput>;
  invokeModelWithBidirectionalStream(
    args: InvokeModelWithBidirectionalStreamCommandInput,
    cb: (err: any, data?: InvokeModelWithBidirectionalStreamCommandOutput) => void
  ): void;
  invokeModelWithBidirectionalStream(
    args: InvokeModelWithBidirectionalStreamCommandInput,
    options: BedrockRuntimeRequestOptions,
    cb: (err: any, data?: InvokeModelWithBidirectionalStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link InvokeModelWithResponseStreamCommand}
   */
  invokeModelWithResponseStream(
    args: InvokeModelWithResponseStreamCommandInput,
    options?: BedrockRuntimeRequestOptions
  ): Promise<InvokeModelWithResponseStreamCommandOutput>;
  invokeModelWithResponseStream(
    args: InvokeModelWithResponseStreamCommandInput,
    cb: (err: any, data?: InvokeModelWithResponseStreamCommandOutput) => void
  ): void;
  invokeModelWithResponseStream(
    args: InvokeModelWithResponseStreamCommandInput,
    options: BedrockRuntimeRequestOptions,
    cb: (err: any, data?: InvokeModelWithResponseStreamCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAsyncInvokesCommand}
   */
  listAsyncInvokes(): Promise<ListAsyncInvokesCommandOutput>;
  listAsyncInvokes(
    args: ListAsyncInvokesCommandInput,
    options?: BedrockRuntimeRequestOptions
  ): Promise<ListAsyncInvokesCommandOutput>;
  listAsyncInvokes(
    args: ListAsyncInvokesCommandInput,
    cb: (err: any, data?: ListAsyncInvokesCommandOutput) => void
  ): void;
  listAsyncInvokes(
    args: ListAsyncInvokesCommandInput,
    options: BedrockRuntimeRequestOptions,
    cb: (err: any, data?: ListAsyncInvokesCommandOutput) => void
  ): void;

  /**
   * @see {@link StartAsyncInvokeCommand}
   */
  startAsyncInvoke(
    args: StartAsyncInvokeCommandInput,
    options?: BedrockRuntimeRequestOptions
  ): Promise<StartAsyncInvokeCommandOutput>;
  startAsyncInvoke(
    args: StartAsyncInvokeCommandInput,
    cb: (err: any, data?: StartAsyncInvokeCommandOutput) => void
  ): void;
  startAsyncInvoke(
    args: StartAsyncInvokeCommandInput,
    options: BedrockRuntimeRequestOptions,
    cb: (err: any, data?: StartAsyncInvokeCommandOutput) => void
  ): void;

  /**
   * @see {@link ListAsyncInvokesCommand}
   * @param args - command input.
   * @param paginationConfig - optional pagination config.
   * @returns AsyncIterable of {@link ListAsyncInvokesCommandOutput}.
   */
  paginateListAsyncInvokes(
    args?: ListAsyncInvokesCommandInput,
    paginationConfig?: Omit<PaginationConfiguration, "client">
  ): ItemsPaginator<ListAsyncInvokesCommandOutput, NonNullable<ListAsyncInvokesCommandOutput["asyncInvokeSummaries"]>[number]>;
}

/**
 * Describes the API operations for running inference using Amazon Bedrock models.
 *
 * @public
 */
export class BedrockRuntime extends BedrockRuntimeClient implements BedrockRuntime {}
createAggregatedClient(commands, BedrockRuntime, { paginators });
