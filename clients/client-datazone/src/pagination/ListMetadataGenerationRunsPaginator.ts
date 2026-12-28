// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMetadataGenerationRunsCommand,
  ListMetadataGenerationRunsCommandInput,
  ListMetadataGenerationRunsCommandOutput,
} from "../commands/ListMetadataGenerationRunsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMetadataGenerationRuns: (
  config: DataZonePaginationConfiguration,
  input: ListMetadataGenerationRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMetadataGenerationRunsCommandOutput, NonNullable<ListMetadataGenerationRunsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListMetadataGenerationRunsCommandInput,
  ListMetadataGenerationRunsCommandOutput,
  NonNullable<ListMetadataGenerationRunsCommandOutput["items"]>[number]
>(DataZoneClient, ListMetadataGenerationRunsCommand, "nextToken", "nextToken", "maxResults", "items");
