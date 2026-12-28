// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContentsCommand,
  ListContentsCommandInput,
  ListContentsCommandOutput,
} from "../commands/ListContentsCommand";
import { WisdomClient } from "../WisdomClient";
import type { WisdomPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContents: (
  config: WisdomPaginationConfiguration,
  input: ListContentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContentsCommandOutput, NonNullable<ListContentsCommandOutput["contentSummaries"]>[number]> = createPaginator<
  WisdomPaginationConfiguration,
  ListContentsCommandInput,
  ListContentsCommandOutput,
  NonNullable<ListContentsCommandOutput["contentSummaries"]>[number]
>(WisdomClient, ListContentsCommand, "nextToken", "nextToken", "maxResults", "contentSummaries");
