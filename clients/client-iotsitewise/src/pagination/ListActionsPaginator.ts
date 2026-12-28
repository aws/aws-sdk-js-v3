// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListActionsCommand, ListActionsCommandInput, ListActionsCommandOutput } from "../commands/ListActionsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListActions: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListActionsCommandOutput, NonNullable<ListActionsCommandOutput["actionSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListActionsCommandInput,
  ListActionsCommandOutput,
  NonNullable<ListActionsCommandOutput["actionSummaries"]>[number]
>(IoTSiteWiseClient, ListActionsCommand, "nextToken", "nextToken", "maxResults", "actionSummaries");
