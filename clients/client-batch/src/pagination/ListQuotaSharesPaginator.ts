// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BatchClient } from "../BatchClient";
import {
  ListQuotaSharesCommand,
  ListQuotaSharesCommandInput,
  ListQuotaSharesCommandOutput,
} from "../commands/ListQuotaSharesCommand";
import type { BatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQuotaShares: (
  config: BatchPaginationConfiguration,
  input: ListQuotaSharesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQuotaSharesCommandOutput, NonNullable<ListQuotaSharesCommandOutput["quotaShares"]>[number]> = createPaginator<
  BatchPaginationConfiguration,
  ListQuotaSharesCommandInput,
  ListQuotaSharesCommandOutput,
  NonNullable<ListQuotaSharesCommandOutput["quotaShares"]>[number]
>(BatchClient, ListQuotaSharesCommand, "nextToken", "nextToken", "maxResults", "quotaShares");
