// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListOrdersCommand, ListOrdersCommandInput, ListOrdersCommandOutput } from "../commands/ListOrdersCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOrders: (
  config: OutpostsPaginationConfiguration,
  input: ListOrdersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOrdersCommandOutput, NonNullable<ListOrdersCommandOutput["Orders"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  ListOrdersCommandInput,
  ListOrdersCommandOutput,
  NonNullable<ListOrdersCommandOutput["Orders"]>[number]
>(OutpostsClient, ListOrdersCommand, "NextToken", "NextToken", "MaxResults", "Orders");
