// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppMonetizationClient } from "../AppMonetizationClient";
import {
  ListThirdPartyCostsCommand,
  ListThirdPartyCostsCommandInput,
  ListThirdPartyCostsCommandOutput,
} from "../commands/ListThirdPartyCostsCommand";
import type { AppMonetizationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThirdPartyCosts: (
  config: AppMonetizationPaginationConfiguration,
  input: ListThirdPartyCostsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThirdPartyCostsCommandOutput, NonNullable<ListThirdPartyCostsCommandOutput["items"]>[number]> = createPaginator<
  AppMonetizationPaginationConfiguration,
  ListThirdPartyCostsCommandInput,
  ListThirdPartyCostsCommandOutput,
  NonNullable<ListThirdPartyCostsCommandOutput["items"]>[number]
>(AppMonetizationClient, ListThirdPartyCostsCommand, "nextToken", "nextToken", "maxResults", "items");
