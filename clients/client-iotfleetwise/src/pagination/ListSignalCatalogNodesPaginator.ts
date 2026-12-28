// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSignalCatalogNodesCommand,
  ListSignalCatalogNodesCommandInput,
  ListSignalCatalogNodesCommandOutput,
} from "../commands/ListSignalCatalogNodesCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSignalCatalogNodes: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListSignalCatalogNodesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSignalCatalogNodesCommandOutput, NonNullable<ListSignalCatalogNodesCommandOutput["nodes"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListSignalCatalogNodesCommandInput,
  ListSignalCatalogNodesCommandOutput,
  NonNullable<ListSignalCatalogNodesCommandOutput["nodes"]>[number]
>(IoTFleetWiseClient, ListSignalCatalogNodesCommand, "nextToken", "nextToken", "maxResults", "nodes");
