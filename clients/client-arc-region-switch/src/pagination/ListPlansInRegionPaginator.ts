// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCRegionSwitchClient } from "../ARCRegionSwitchClient";
import {
  ListPlansInRegionCommand,
  ListPlansInRegionCommandInput,
  ListPlansInRegionCommandOutput,
} from "../commands/ListPlansInRegionCommand";
import type { ARCRegionSwitchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlansInRegion: (
  config: ARCRegionSwitchPaginationConfiguration,
  input: ListPlansInRegionCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPlansInRegionCommandOutput, NonNullable<ListPlansInRegionCommandOutput["plans"]>[number]> = createPaginator<
  ARCRegionSwitchPaginationConfiguration,
  ListPlansInRegionCommandInput,
  ListPlansInRegionCommandOutput,
  NonNullable<ListPlansInRegionCommandOutput["plans"]>[number]
>(ARCRegionSwitchClient, ListPlansInRegionCommand, "nextToken", "nextToken", "maxResults", "plans");
