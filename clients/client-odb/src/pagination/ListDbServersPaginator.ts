// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDbServersCommand,
  ListDbServersCommandInput,
  ListDbServersCommandOutput,
} from "../commands/ListDbServersCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDbServers: (
  config: OdbPaginationConfiguration,
  input: ListDbServersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDbServersCommandOutput, NonNullable<ListDbServersCommandOutput["dbServers"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListDbServersCommandInput,
  ListDbServersCommandOutput,
  NonNullable<ListDbServersCommandOutput["dbServers"]>[number]
>(OdbClient, ListDbServersCommand, "nextToken", "nextToken", "maxResults", "dbServers");
