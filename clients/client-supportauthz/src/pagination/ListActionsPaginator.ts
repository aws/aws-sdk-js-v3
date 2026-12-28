// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListActionsCommand, ListActionsCommandInput, ListActionsCommandOutput } from "../commands/ListActionsCommand";
import { SupportAuthZClient } from "../SupportAuthZClient";
import type { SupportAuthZPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActions: (
  config: SupportAuthZPaginationConfiguration,
  input: ListActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActionsCommandOutput, NonNullable<ListActionsCommandOutput["actionSummaries"]>[number]> = createPaginator<
  SupportAuthZPaginationConfiguration,
  ListActionsCommandInput,
  ListActionsCommandOutput,
  NonNullable<ListActionsCommandOutput["actionSummaries"]>[number]
>(SupportAuthZClient, ListActionsCommand, "nextToken", "nextToken", "maxResults", "actionSummaries");
