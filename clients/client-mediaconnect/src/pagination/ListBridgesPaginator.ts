// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListBridgesCommand, ListBridgesCommandInput, ListBridgesCommandOutput } from "../commands/ListBridgesCommand";
import { MediaConnectClient } from "../MediaConnectClient";
import type { MediaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBridges: (
  config: MediaConnectPaginationConfiguration,
  input: ListBridgesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBridgesCommandOutput, NonNullable<ListBridgesCommandOutput["Bridges"]>[number]> = createPaginator<
  MediaConnectPaginationConfiguration,
  ListBridgesCommandInput,
  ListBridgesCommandOutput,
  NonNullable<ListBridgesCommandOutput["Bridges"]>[number]
>(MediaConnectClient, ListBridgesCommand, "NextToken", "NextToken", "MaxResults", "Bridges");
