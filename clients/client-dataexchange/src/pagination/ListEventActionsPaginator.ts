// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEventActionsCommand,
  ListEventActionsCommandInput,
  ListEventActionsCommandOutput,
} from "../commands/ListEventActionsCommand";
import { DataExchangeClient } from "../DataExchangeClient";
import type { DataExchangePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventActions: (
  config: DataExchangePaginationConfiguration,
  input: ListEventActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventActionsCommandOutput, NonNullable<ListEventActionsCommandOutput["EventActions"]>[number]> = createPaginator<
  DataExchangePaginationConfiguration,
  ListEventActionsCommandInput,
  ListEventActionsCommandOutput,
  NonNullable<ListEventActionsCommandOutput["EventActions"]>[number]
>(DataExchangeClient, ListEventActionsCommand, "NextToken", "NextToken", "MaxResults", "EventActions");
