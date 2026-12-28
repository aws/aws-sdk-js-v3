// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppFabricClient } from "../AppFabricClient";
import {
  ListIngestionsCommand,
  ListIngestionsCommandInput,
  ListIngestionsCommandOutput,
} from "../commands/ListIngestionsCommand";
import type { AppFabricPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIngestions: (
  config: AppFabricPaginationConfiguration,
  input: ListIngestionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIngestionsCommandOutput, NonNullable<ListIngestionsCommandOutput["ingestions"]>[number]> = createPaginator<
  AppFabricPaginationConfiguration,
  ListIngestionsCommandInput,
  ListIngestionsCommandOutput,
  NonNullable<ListIngestionsCommandOutput["ingestions"]>[number]
>(AppFabricClient, ListIngestionsCommand, "nextToken", "nextToken", "maxResults", "ingestions");
