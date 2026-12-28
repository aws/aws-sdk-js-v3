// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPageReceiptsCommand,
  ListPageReceiptsCommandInput,
  ListPageReceiptsCommandOutput,
} from "../commands/ListPageReceiptsCommand";
import { SSMContactsClient } from "../SSMContactsClient";
import type { SSMContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPageReceipts: (
  config: SSMContactsPaginationConfiguration,
  input: ListPageReceiptsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPageReceiptsCommandOutput, NonNullable<ListPageReceiptsCommandOutput["Receipts"]>[number]> = createPaginator<
  SSMContactsPaginationConfiguration,
  ListPageReceiptsCommandInput,
  ListPageReceiptsCommandOutput,
  NonNullable<ListPageReceiptsCommandOutput["Receipts"]>[number]
>(SSMContactsClient, ListPageReceiptsCommand, "NextToken", "NextToken", "MaxResults", "Receipts");
