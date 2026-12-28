// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ChatbotClient } from "../ChatbotClient";
import {
  ListCustomActionsCommand,
  ListCustomActionsCommandInput,
  ListCustomActionsCommandOutput,
} from "../commands/ListCustomActionsCommand";
import type { ChatbotPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomActions: (
  config: ChatbotPaginationConfiguration,
  input: ListCustomActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomActionsCommandOutput, NonNullable<ListCustomActionsCommandOutput["CustomActions"]>[number]> = createPaginator<
  ChatbotPaginationConfiguration,
  ListCustomActionsCommandInput,
  ListCustomActionsCommandOutput,
  NonNullable<ListCustomActionsCommandOutput["CustomActions"]>[number]
>(ChatbotClient, ListCustomActionsCommand, "NextToken", "NextToken", "MaxResults", "CustomActions");
