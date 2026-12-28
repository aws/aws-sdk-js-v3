// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRulesCommand, ListRulesCommandInput, ListRulesCommandOutput } from "../commands/ListRulesCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRules: (
  config: DataZonePaginationConfiguration,
  input: ListRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRulesCommandOutput, NonNullable<ListRulesCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListRulesCommandInput,
  ListRulesCommandOutput,
  NonNullable<ListRulesCommandOutput["items"]>[number]
>(DataZoneClient, ListRulesCommand, "nextToken", "nextToken", "maxResults", "items");
