// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFileSharesCommand,
  ListFileSharesCommandInput,
  ListFileSharesCommandOutput,
} from "../commands/ListFileSharesCommand";
import { StorageGatewayClient } from "../StorageGatewayClient";
import type { StorageGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFileShares: (
  config: StorageGatewayPaginationConfiguration,
  input: ListFileSharesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFileSharesCommandOutput, NonNullable<ListFileSharesCommandOutput["FileShareInfoList"]>[number]> = createPaginator<
  StorageGatewayPaginationConfiguration,
  ListFileSharesCommandInput,
  ListFileSharesCommandOutput,
  NonNullable<ListFileSharesCommandOutput["FileShareInfoList"]>[number]
>(StorageGatewayClient, ListFileSharesCommand, "Marker", "NextMarker", "Limit", "FileShareInfoList");
