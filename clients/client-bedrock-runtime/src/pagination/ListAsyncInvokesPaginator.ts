// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockRuntimeClient } from "../BedrockRuntimeClient";
import {
  ListAsyncInvokesCommand,
  ListAsyncInvokesCommandInput,
  ListAsyncInvokesCommandOutput,
} from "../commands/ListAsyncInvokesCommand";
import type { BedrockRuntimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAsyncInvokes: (
  config: BedrockRuntimePaginationConfiguration,
  input: ListAsyncInvokesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAsyncInvokesCommandOutput, NonNullable<ListAsyncInvokesCommandOutput["asyncInvokeSummaries"]>[number]> = createPaginator<
  BedrockRuntimePaginationConfiguration,
  ListAsyncInvokesCommandInput,
  ListAsyncInvokesCommandOutput,
  NonNullable<ListAsyncInvokesCommandOutput["asyncInvokeSummaries"]>[number]
>(BedrockRuntimeClient, ListAsyncInvokesCommand, "nextToken", "nextToken", "maxResults", "asyncInvokeSummaries");
