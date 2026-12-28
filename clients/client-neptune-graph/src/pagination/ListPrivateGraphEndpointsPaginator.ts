// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPrivateGraphEndpointsCommand,
  ListPrivateGraphEndpointsCommandInput,
  ListPrivateGraphEndpointsCommandOutput,
} from "../commands/ListPrivateGraphEndpointsCommand";
import { NeptuneGraphClient } from "../NeptuneGraphClient";
import type { NeptuneGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrivateGraphEndpoints: (
  config: NeptuneGraphPaginationConfiguration,
  input: ListPrivateGraphEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPrivateGraphEndpointsCommandOutput, NonNullable<ListPrivateGraphEndpointsCommandOutput["privateGraphEndpoints"]>[number]> = createPaginator<
  NeptuneGraphPaginationConfiguration,
  ListPrivateGraphEndpointsCommandInput,
  ListPrivateGraphEndpointsCommandOutput,
  NonNullable<ListPrivateGraphEndpointsCommandOutput["privateGraphEndpoints"]>[number]
>(NeptuneGraphClient, ListPrivateGraphEndpointsCommand, "nextToken", "nextToken", "maxResults", "privateGraphEndpoints");
