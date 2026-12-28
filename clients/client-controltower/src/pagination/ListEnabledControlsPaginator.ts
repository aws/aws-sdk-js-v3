// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnabledControlsCommand,
  ListEnabledControlsCommandInput,
  ListEnabledControlsCommandOutput,
} from "../commands/ListEnabledControlsCommand";
import { ControlTowerClient } from "../ControlTowerClient";
import type { ControlTowerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnabledControls: (
  config: ControlTowerPaginationConfiguration,
  input: ListEnabledControlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnabledControlsCommandOutput, NonNullable<ListEnabledControlsCommandOutput["enabledControls"]>[number]> = createPaginator<
  ControlTowerPaginationConfiguration,
  ListEnabledControlsCommandInput,
  ListEnabledControlsCommandOutput,
  NonNullable<ListEnabledControlsCommandOutput["enabledControls"]>[number]
>(ControlTowerClient, ListEnabledControlsCommand, "nextToken", "nextToken", "maxResults", "enabledControls");
