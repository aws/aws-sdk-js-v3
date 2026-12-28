// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRunsCommand, ListRunsCommandInput, ListRunsCommandOutput } from "../commands/ListRunsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRuns: (
  config: OmicsPaginationConfiguration,
  input: ListRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRunsCommandOutput, NonNullable<ListRunsCommandOutput["items"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListRunsCommandInput,
  ListRunsCommandOutput,
  NonNullable<ListRunsCommandOutput["items"]>[number]
>(OmicsClient, ListRunsCommand, "startingToken", "nextToken", "maxResults", "items");
