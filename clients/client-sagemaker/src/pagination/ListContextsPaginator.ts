// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContextsCommand,
  ListContextsCommandInput,
  ListContextsCommandOutput,
} from "../commands/ListContextsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContexts: (
  config: SageMakerPaginationConfiguration,
  input: ListContextsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContextsCommandOutput, NonNullable<ListContextsCommandOutput["ContextSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListContextsCommandInput,
  ListContextsCommandOutput,
  NonNullable<ListContextsCommandOutput["ContextSummaries"]>[number]
>(SageMakerClient, ListContextsCommand, "NextToken", "NextToken", "MaxResults", "ContextSummaries");
