// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBaselinesCommand,
  ListBaselinesCommandInput,
  ListBaselinesCommandOutput,
} from "../commands/ListBaselinesCommand";
import { ControlTowerClient } from "../ControlTowerClient";
import type { ControlTowerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBaselines: (
  config: ControlTowerPaginationConfiguration,
  input: ListBaselinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBaselinesCommandOutput, NonNullable<ListBaselinesCommandOutput["baselines"]>[number]> = createPaginator<
  ControlTowerPaginationConfiguration,
  ListBaselinesCommandInput,
  ListBaselinesCommandOutput,
  NonNullable<ListBaselinesCommandOutput["baselines"]>[number]
>(ControlTowerClient, ListBaselinesCommand, "nextToken", "nextToken", "maxResults", "baselines");
