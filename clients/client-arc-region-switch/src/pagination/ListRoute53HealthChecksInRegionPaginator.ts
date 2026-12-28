// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCRegionSwitchClient } from "../ARCRegionSwitchClient";
import {
  ListRoute53HealthChecksInRegionCommand,
  ListRoute53HealthChecksInRegionCommandInput,
  ListRoute53HealthChecksInRegionCommandOutput,
} from "../commands/ListRoute53HealthChecksInRegionCommand";
import type { ARCRegionSwitchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoute53HealthChecksInRegion: (
  config: ARCRegionSwitchPaginationConfiguration,
  input: ListRoute53HealthChecksInRegionCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoute53HealthChecksInRegionCommandOutput, NonNullable<ListRoute53HealthChecksInRegionCommandOutput["healthChecks"]>[number]> = createPaginator<
  ARCRegionSwitchPaginationConfiguration,
  ListRoute53HealthChecksInRegionCommandInput,
  ListRoute53HealthChecksInRegionCommandOutput,
  NonNullable<ListRoute53HealthChecksInRegionCommandOutput["healthChecks"]>[number]
>(ARCRegionSwitchClient, ListRoute53HealthChecksInRegionCommand, "nextToken", "nextToken", "maxResults", "healthChecks");
