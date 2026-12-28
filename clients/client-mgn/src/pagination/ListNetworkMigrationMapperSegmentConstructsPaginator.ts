// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationMapperSegmentConstructsCommand,
  ListNetworkMigrationMapperSegmentConstructsCommandInput,
  ListNetworkMigrationMapperSegmentConstructsCommandOutput,
} from "../commands/ListNetworkMigrationMapperSegmentConstructsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationMapperSegmentConstructs: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationMapperSegmentConstructsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationMapperSegmentConstructsCommandOutput, NonNullable<ListNetworkMigrationMapperSegmentConstructsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationMapperSegmentConstructsCommandInput,
  ListNetworkMigrationMapperSegmentConstructsCommandOutput,
  NonNullable<ListNetworkMigrationMapperSegmentConstructsCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationMapperSegmentConstructsCommand, "nextToken", "nextToken", "maxResults", "items");
