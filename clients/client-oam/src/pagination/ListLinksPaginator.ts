// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListLinksCommand, ListLinksCommandInput, ListLinksCommandOutput } from "../commands/ListLinksCommand";
import { OAMClient } from "../OAMClient";
import type { OAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLinks: (
  config: OAMPaginationConfiguration,
  input: ListLinksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLinksCommandOutput, NonNullable<ListLinksCommandOutput["Items"]>[number]> = createPaginator<
  OAMPaginationConfiguration,
  ListLinksCommandInput,
  ListLinksCommandOutput,
  NonNullable<ListLinksCommandOutput["Items"]>[number]
>(OAMClient, ListLinksCommand, "NextToken", "NextToken", "MaxResults", "Items");
