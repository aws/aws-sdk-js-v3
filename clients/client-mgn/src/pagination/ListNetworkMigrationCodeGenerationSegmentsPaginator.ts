// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationCodeGenerationSegmentsCommand,
  ListNetworkMigrationCodeGenerationSegmentsCommandInput,
  ListNetworkMigrationCodeGenerationSegmentsCommandOutput,
} from "../commands/ListNetworkMigrationCodeGenerationSegmentsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationCodeGenerationSegments: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationCodeGenerationSegmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationCodeGenerationSegmentsCommandOutput, NonNullable<ListNetworkMigrationCodeGenerationSegmentsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationCodeGenerationSegmentsCommandInput,
  ListNetworkMigrationCodeGenerationSegmentsCommandOutput,
  NonNullable<ListNetworkMigrationCodeGenerationSegmentsCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationCodeGenerationSegmentsCommand, "nextToken", "nextToken", "maxResults", "items");
