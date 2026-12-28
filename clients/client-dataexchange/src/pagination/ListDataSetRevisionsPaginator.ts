// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSetRevisionsCommand,
  ListDataSetRevisionsCommandInput,
  ListDataSetRevisionsCommandOutput,
} from "../commands/ListDataSetRevisionsCommand";
import { DataExchangeClient } from "../DataExchangeClient";
import type { DataExchangePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSetRevisions: (
  config: DataExchangePaginationConfiguration,
  input: ListDataSetRevisionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSetRevisionsCommandOutput, NonNullable<ListDataSetRevisionsCommandOutput["Revisions"]>[number]> = createPaginator<
  DataExchangePaginationConfiguration,
  ListDataSetRevisionsCommandInput,
  ListDataSetRevisionsCommandOutput,
  NonNullable<ListDataSetRevisionsCommandOutput["Revisions"]>[number]
>(DataExchangeClient, ListDataSetRevisionsCommand, "NextToken", "NextToken", "MaxResults", "Revisions");
