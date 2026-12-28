// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListSharesCommand, ListSharesCommandInput, ListSharesCommandOutput } from "../commands/ListSharesCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListShares: (
  config: OmicsPaginationConfiguration,
  input: ListSharesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSharesCommandOutput, NonNullable<ListSharesCommandOutput["shares"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListSharesCommandInput,
  ListSharesCommandOutput,
  NonNullable<ListSharesCommandOutput["shares"]>[number]
>(OmicsClient, ListSharesCommand, "nextToken", "nextToken", "maxResults", "shares");
