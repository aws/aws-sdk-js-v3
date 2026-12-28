// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttachedLinksCommand,
  ListAttachedLinksCommandInput,
  ListAttachedLinksCommandOutput,
} from "../commands/ListAttachedLinksCommand";
import { OAMClient } from "../OAMClient";
import type { OAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttachedLinks: (
  config: OAMPaginationConfiguration,
  input: ListAttachedLinksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttachedLinksCommandOutput, NonNullable<ListAttachedLinksCommandOutput["Items"]>[number]> = createPaginator<
  OAMPaginationConfiguration,
  ListAttachedLinksCommandInput,
  ListAttachedLinksCommandOutput,
  NonNullable<ListAttachedLinksCommandOutput["Items"]>[number]
>(OAMClient, ListAttachedLinksCommand, "NextToken", "NextToken", "MaxResults", "Items");
