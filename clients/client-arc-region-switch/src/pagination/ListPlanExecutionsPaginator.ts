// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCRegionSwitchClient } from "../ARCRegionSwitchClient";
import {
  ListPlanExecutionsCommand,
  ListPlanExecutionsCommandInput,
  ListPlanExecutionsCommandOutput,
} from "../commands/ListPlanExecutionsCommand";
import type { ARCRegionSwitchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlanExecutions: (
  config: ARCRegionSwitchPaginationConfiguration,
  input: ListPlanExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPlanExecutionsCommandOutput, NonNullable<ListPlanExecutionsCommandOutput["items"]>[number]> = createPaginator<
  ARCRegionSwitchPaginationConfiguration,
  ListPlanExecutionsCommandInput,
  ListPlanExecutionsCommandOutput,
  NonNullable<ListPlanExecutionsCommandOutput["items"]>[number]
>(ARCRegionSwitchClient, ListPlanExecutionsCommand, "nextToken", "nextToken", "maxResults", "items");
