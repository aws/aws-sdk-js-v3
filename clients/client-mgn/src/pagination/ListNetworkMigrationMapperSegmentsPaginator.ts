// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationMapperSegmentsCommand,
  ListNetworkMigrationMapperSegmentsCommandInput,
  ListNetworkMigrationMapperSegmentsCommandOutput,
} from "../commands/ListNetworkMigrationMapperSegmentsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationMapperSegments: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationMapperSegmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationMapperSegmentsCommandOutput, NonNullable<ListNetworkMigrationMapperSegmentsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationMapperSegmentsCommandInput,
  ListNetworkMigrationMapperSegmentsCommandOutput,
  NonNullable<ListNetworkMigrationMapperSegmentsCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationMapperSegmentsCommand, "nextToken", "nextToken", "maxResults", "items");
