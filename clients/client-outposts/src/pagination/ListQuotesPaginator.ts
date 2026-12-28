// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListQuotesCommand, ListQuotesCommandInput, ListQuotesCommandOutput } from "../commands/ListQuotesCommand";
import { OutpostsClient } from "../OutpostsClient";
import type { OutpostsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQuotes: (
  config: OutpostsPaginationConfiguration,
  input: ListQuotesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQuotesCommandOutput, NonNullable<ListQuotesCommandOutput["Quotes"]>[number]> = createPaginator<
  OutpostsPaginationConfiguration,
  ListQuotesCommandInput,
  ListQuotesCommandOutput,
  NonNullable<ListQuotesCommandOutput["Quotes"]>[number]
>(OutpostsClient, ListQuotesCommand, "NextToken", "NextToken", "MaxResults", "Quotes");
