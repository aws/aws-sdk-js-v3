// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListMapRunsCommand, ListMapRunsCommandInput, ListMapRunsCommandOutput } from "../commands/ListMapRunsCommand";
import { SFNClient } from "../SFNClient";
import type { SFNPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMapRuns: (
  config: SFNPaginationConfiguration,
  input: ListMapRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMapRunsCommandOutput, NonNullable<ListMapRunsCommandOutput["mapRuns"]>[number]> = createPaginator<
  SFNPaginationConfiguration,
  ListMapRunsCommandInput,
  ListMapRunsCommandOutput,
  NonNullable<ListMapRunsCommandOutput["mapRuns"]>[number]
>(SFNClient, ListMapRunsCommand, "nextToken", "nextToken", "maxResults", "mapRuns");
