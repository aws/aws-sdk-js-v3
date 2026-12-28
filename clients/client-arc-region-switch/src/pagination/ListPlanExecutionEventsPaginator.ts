// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCRegionSwitchClient } from "../ARCRegionSwitchClient";
import {
  ListPlanExecutionEventsCommand,
  ListPlanExecutionEventsCommandInput,
  ListPlanExecutionEventsCommandOutput,
} from "../commands/ListPlanExecutionEventsCommand";
import type { ARCRegionSwitchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlanExecutionEvents: (
  config: ARCRegionSwitchPaginationConfiguration,
  input: ListPlanExecutionEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPlanExecutionEventsCommandOutput, NonNullable<ListPlanExecutionEventsCommandOutput["items"]>[number]> = createPaginator<
  ARCRegionSwitchPaginationConfiguration,
  ListPlanExecutionEventsCommandInput,
  ListPlanExecutionEventsCommandOutput,
  NonNullable<ListPlanExecutionEventsCommandOutput["items"]>[number]
>(ARCRegionSwitchClient, ListPlanExecutionEventsCommand, "nextToken", "nextToken", "maxResults", "items");
