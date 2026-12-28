// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSSERegionsCommand,
  ListSSERegionsCommandInput,
  ListSSERegionsCommandOutput,
} from "../commands/ListSSERegionsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSSERegions: (
  config: NetworkManagerPaginationConfiguration,
  input: ListSSERegionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSSERegionsCommandOutput, NonNullable<ListSSERegionsCommandOutput["Regions"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListSSERegionsCommandInput,
  ListSSERegionsCommandOutput,
  NonNullable<ListSSERegionsCommandOutput["Regions"]>[number]
>(NetworkManagerClient, ListSSERegionsCommand, "NextToken", "NextToken", "MaxResults", "Regions");
