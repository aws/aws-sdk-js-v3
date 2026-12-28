// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContextsCommand,
  ListContextsCommandInput,
  ListContextsCommandOutput,
} from "../commands/ListContextsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContexts: (
  config: NetworkManagerPaginationConfiguration,
  input: ListContextsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContextsCommandOutput, NonNullable<ListContextsCommandOutput["Contexts"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListContextsCommandInput,
  ListContextsCommandOutput,
  NonNullable<ListContextsCommandOutput["Contexts"]>[number]
>(NetworkManagerClient, ListContextsCommand, "NextToken", "NextToken", "MaxResults", "Contexts");
