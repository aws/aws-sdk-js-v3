// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListServersCommand, ListServersCommandInput, ListServersCommandOutput } from "../commands/ListServersCommand";
import { TransferClient } from "../TransferClient";
import type { TransferPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServers: (
  config: TransferPaginationConfiguration,
  input: ListServersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServersCommandOutput, NonNullable<ListServersCommandOutput["Servers"]>[number]> = createPaginator<
  TransferPaginationConfiguration,
  ListServersCommandInput,
  ListServersCommandOutput,
  NonNullable<ListServersCommandOutput["Servers"]>[number]
>(TransferClient, ListServersCommand, "NextToken", "NextToken", "MaxResults", "Servers");
