// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentBlueprintsCommand,
  ListEnvironmentBlueprintsCommandInput,
  ListEnvironmentBlueprintsCommandOutput,
} from "../commands/ListEnvironmentBlueprintsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironmentBlueprints: (
  config: DataZonePaginationConfiguration,
  input: ListEnvironmentBlueprintsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentBlueprintsCommandOutput, NonNullable<ListEnvironmentBlueprintsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListEnvironmentBlueprintsCommandInput,
  ListEnvironmentBlueprintsCommandOutput,
  NonNullable<ListEnvironmentBlueprintsCommandOutput["items"]>[number]
>(DataZoneClient, ListEnvironmentBlueprintsCommand, "nextToken", "nextToken", "maxResults", "items");
