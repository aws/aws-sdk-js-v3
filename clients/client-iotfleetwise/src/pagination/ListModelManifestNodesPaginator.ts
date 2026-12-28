// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelManifestNodesCommand,
  ListModelManifestNodesCommandInput,
  ListModelManifestNodesCommandOutput,
} from "../commands/ListModelManifestNodesCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelManifestNodes: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListModelManifestNodesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelManifestNodesCommandOutput, NonNullable<ListModelManifestNodesCommandOutput["nodes"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListModelManifestNodesCommandInput,
  ListModelManifestNodesCommandOutput,
  NonNullable<ListModelManifestNodesCommandOutput["nodes"]>[number]
>(IoTFleetWiseClient, ListModelManifestNodesCommand, "nextToken", "nextToken", "maxResults", "nodes");
