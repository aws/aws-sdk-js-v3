// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAttacksCommand, ListAttacksCommandInput, ListAttacksCommandOutput } from "../commands/ListAttacksCommand";
import { ShieldClient } from "../ShieldClient";
import type { ShieldPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttacks: (
  config: ShieldPaginationConfiguration,
  input: ListAttacksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttacksCommandOutput, NonNullable<ListAttacksCommandOutput["AttackSummaries"]>[number]> = createPaginator<
  ShieldPaginationConfiguration,
  ListAttacksCommandInput,
  ListAttacksCommandOutput,
  NonNullable<ListAttacksCommandOutput["AttackSummaries"]>[number]
>(ShieldClient, ListAttacksCommand, "NextToken", "NextToken", "MaxResults", "AttackSummaries");
