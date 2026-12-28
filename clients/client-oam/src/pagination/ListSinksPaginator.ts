// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSinksCommand, ListSinksCommandInput, ListSinksCommandOutput } from "../commands/ListSinksCommand";
import { OAMClient } from "../OAMClient";
import type { OAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSinks: (
  config: OAMPaginationConfiguration,
  input: ListSinksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSinksCommandOutput, NonNullable<ListSinksCommandOutput["Items"]>[number]> = createPaginator<
  OAMPaginationConfiguration,
  ListSinksCommandInput,
  ListSinksCommandOutput,
  NonNullable<ListSinksCommandOutput["Items"]>[number]
>(OAMClient, ListSinksCommand, "NextToken", "NextToken", "MaxResults", "Items");
