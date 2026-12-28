// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExtensibleSourceServersCommand,
  ListExtensibleSourceServersCommandInput,
  ListExtensibleSourceServersCommandOutput,
} from "../commands/ListExtensibleSourceServersCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExtensibleSourceServers: (
  config: DrsPaginationConfiguration,
  input: ListExtensibleSourceServersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExtensibleSourceServersCommandOutput, NonNullable<ListExtensibleSourceServersCommandOutput["items"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  ListExtensibleSourceServersCommandInput,
  ListExtensibleSourceServersCommandOutput,
  NonNullable<ListExtensibleSourceServersCommandOutput["items"]>[number]
>(DrsClient, ListExtensibleSourceServersCommand, "nextToken", "nextToken", "maxResults", "items");
