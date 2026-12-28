// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnvironmentBlueprintConfigurationsCommand,
  ListEnvironmentBlueprintConfigurationsCommandInput,
  ListEnvironmentBlueprintConfigurationsCommandOutput,
} from "../commands/ListEnvironmentBlueprintConfigurationsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironmentBlueprintConfigurations: (
  config: DataZonePaginationConfiguration,
  input: ListEnvironmentBlueprintConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentBlueprintConfigurationsCommandOutput, NonNullable<ListEnvironmentBlueprintConfigurationsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListEnvironmentBlueprintConfigurationsCommandInput,
  ListEnvironmentBlueprintConfigurationsCommandOutput,
  NonNullable<ListEnvironmentBlueprintConfigurationsCommandOutput["items"]>[number]
>(DataZoneClient, ListEnvironmentBlueprintConfigurationsCommand, "nextToken", "nextToken", "maxResults", "items");
