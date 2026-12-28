// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetTypesCommand,
  ListAssetTypesCommandInput,
  ListAssetTypesCommandOutput,
} from "../commands/ListAssetTypesCommand";
import { DevOpsAgentClient } from "../DevOpsAgentClient";
import type { DevOpsAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetTypes: (
  config: DevOpsAgentPaginationConfiguration,
  input: ListAssetTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetTypesCommandOutput, NonNullable<ListAssetTypesCommandOutput["items"]>[number]> = createPaginator<
  DevOpsAgentPaginationConfiguration,
  ListAssetTypesCommandInput,
  ListAssetTypesCommandOutput,
  NonNullable<ListAssetTypesCommandOutput["items"]>[number]
>(DevOpsAgentClient, ListAssetTypesCommand, "nextToken", "nextToken", "maxResults", "items");
