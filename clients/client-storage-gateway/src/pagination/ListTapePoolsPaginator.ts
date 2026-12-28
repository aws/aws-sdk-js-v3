// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTapePoolsCommand,
  ListTapePoolsCommandInput,
  ListTapePoolsCommandOutput,
} from "../commands/ListTapePoolsCommand";
import { StorageGatewayClient } from "../StorageGatewayClient";
import type { StorageGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTapePools: (
  config: StorageGatewayPaginationConfiguration,
  input: ListTapePoolsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTapePoolsCommandOutput, NonNullable<ListTapePoolsCommandOutput["PoolInfos"]>[number]> = createPaginator<
  StorageGatewayPaginationConfiguration,
  ListTapePoolsCommandInput,
  ListTapePoolsCommandOutput,
  NonNullable<ListTapePoolsCommandOutput["PoolInfos"]>[number]
>(StorageGatewayClient, ListTapePoolsCommand, "Marker", "Marker", "Limit", "PoolInfos");
