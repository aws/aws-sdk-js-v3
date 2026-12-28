// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListControlOperationsCommand,
  ListControlOperationsCommandInput,
  ListControlOperationsCommandOutput,
} from "../commands/ListControlOperationsCommand";
import { ControlTowerClient } from "../ControlTowerClient";
import type { ControlTowerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListControlOperations: (
  config: ControlTowerPaginationConfiguration,
  input: ListControlOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListControlOperationsCommandOutput, NonNullable<ListControlOperationsCommandOutput["controlOperations"]>[number]> = createPaginator<
  ControlTowerPaginationConfiguration,
  ListControlOperationsCommandInput,
  ListControlOperationsCommandOutput,
  NonNullable<ListControlOperationsCommandOutput["controlOperations"]>[number]
>(ControlTowerClient, ListControlOperationsCommand, "nextToken", "nextToken", "maxResults", "controlOperations");
