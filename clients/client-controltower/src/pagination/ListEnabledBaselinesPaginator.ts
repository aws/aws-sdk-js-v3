// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnabledBaselinesCommand,
  ListEnabledBaselinesCommandInput,
  ListEnabledBaselinesCommandOutput,
} from "../commands/ListEnabledBaselinesCommand";
import { ControlTowerClient } from "../ControlTowerClient";
import type { ControlTowerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnabledBaselines: (
  config: ControlTowerPaginationConfiguration,
  input: ListEnabledBaselinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnabledBaselinesCommandOutput, NonNullable<ListEnabledBaselinesCommandOutput["enabledBaselines"]>[number]> = createPaginator<
  ControlTowerPaginationConfiguration,
  ListEnabledBaselinesCommandInput,
  ListEnabledBaselinesCommandOutput,
  NonNullable<ListEnabledBaselinesCommandOutput["enabledBaselines"]>[number]
>(ControlTowerClient, ListEnabledBaselinesCommand, "nextToken", "nextToken", "maxResults", "enabledBaselines");
