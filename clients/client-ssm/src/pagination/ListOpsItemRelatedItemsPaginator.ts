// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOpsItemRelatedItemsCommand,
  ListOpsItemRelatedItemsCommandInput,
  ListOpsItemRelatedItemsCommandOutput,
} from "../commands/ListOpsItemRelatedItemsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOpsItemRelatedItems: (
  config: SSMPaginationConfiguration,
  input: ListOpsItemRelatedItemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOpsItemRelatedItemsCommandOutput, NonNullable<ListOpsItemRelatedItemsCommandOutput["Summaries"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListOpsItemRelatedItemsCommandInput,
  ListOpsItemRelatedItemsCommandOutput,
  NonNullable<ListOpsItemRelatedItemsCommandOutput["Summaries"]>[number]
>(SSMClient, ListOpsItemRelatedItemsCommand, "NextToken", "NextToken", "MaxResults", "Summaries");
