// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchQuickConnectsCommand,
  SearchQuickConnectsCommandInput,
  SearchQuickConnectsCommandOutput,
} from "../commands/SearchQuickConnectsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchQuickConnects: (
  config: ConnectPaginationConfiguration,
  input: SearchQuickConnectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchQuickConnectsCommandOutput, NonNullable<SearchQuickConnectsCommandOutput["QuickConnects"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchQuickConnectsCommandInput,
  SearchQuickConnectsCommandOutput,
  NonNullable<SearchQuickConnectsCommandOutput["QuickConnects"]>[number]
>(ConnectClient, SearchQuickConnectsCommand, "NextToken", "NextToken", "MaxResults", "QuickConnects");
