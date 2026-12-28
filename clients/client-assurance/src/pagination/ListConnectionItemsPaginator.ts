// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListConnectionItemsCommand,
  ListConnectionItemsCommandInput,
  ListConnectionItemsCommandOutput,
} from "../commands/ListConnectionItemsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectionItems: (
  config: AssurancePaginationConfiguration,
  input: ListConnectionItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectionItemsCommandOutput, NonNullable<ListConnectionItemsCommandOutput["items"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListConnectionItemsCommandInput,
  ListConnectionItemsCommandOutput,
  NonNullable<ListConnectionItemsCommandOutput["items"]>[number]
>(AssuranceClient, ListConnectionItemsCommand, "nextToken", "nextToken", "maxResults", "items");
