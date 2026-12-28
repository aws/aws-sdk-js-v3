// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCRegionSwitchClient } from "../ARCRegionSwitchClient";
import { ListPlansCommand, ListPlansCommandInput, ListPlansCommandOutput } from "../commands/ListPlansCommand";
import type { ARCRegionSwitchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlans: (
  config: ARCRegionSwitchPaginationConfiguration,
  input: ListPlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPlansCommandOutput, NonNullable<ListPlansCommandOutput["plans"]>[number]> = createPaginator<
  ARCRegionSwitchPaginationConfiguration,
  ListPlansCommandInput,
  ListPlansCommandOutput,
  NonNullable<ListPlansCommandOutput["plans"]>[number]
>(ARCRegionSwitchClient, ListPlansCommand, "nextToken", "nextToken", "maxResults", "plans");
