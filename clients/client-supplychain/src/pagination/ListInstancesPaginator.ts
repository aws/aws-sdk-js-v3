// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstancesCommand,
  ListInstancesCommandInput,
  ListInstancesCommandOutput,
} from "../commands/ListInstancesCommand";
import { SupplyChainClient } from "../SupplyChainClient";
import type { SupplyChainPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstances: (
  config: SupplyChainPaginationConfiguration,
  input: ListInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstancesCommandOutput, NonNullable<ListInstancesCommandOutput["instances"]>[number]> = createPaginator<
  SupplyChainPaginationConfiguration,
  ListInstancesCommandInput,
  ListInstancesCommandOutput,
  NonNullable<ListInstancesCommandOutput["instances"]>[number]
>(SupplyChainClient, ListInstancesCommand, "nextToken", "nextToken", "maxResults", "instances");
