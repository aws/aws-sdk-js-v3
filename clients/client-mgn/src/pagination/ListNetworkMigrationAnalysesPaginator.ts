// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationAnalysesCommand,
  ListNetworkMigrationAnalysesCommandInput,
  ListNetworkMigrationAnalysesCommandOutput,
} from "../commands/ListNetworkMigrationAnalysesCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationAnalyses: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationAnalysesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationAnalysesCommandOutput, NonNullable<ListNetworkMigrationAnalysesCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationAnalysesCommandInput,
  ListNetworkMigrationAnalysesCommandOutput,
  NonNullable<ListNetworkMigrationAnalysesCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationAnalysesCommand, "nextToken", "nextToken", "maxResults", "items");
