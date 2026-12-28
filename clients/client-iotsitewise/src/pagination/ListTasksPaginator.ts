// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTasksCommand, ListTasksCommandInput, ListTasksCommandOutput } from "../commands/ListTasksCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTasks: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTasksCommandOutput, NonNullable<ListTasksCommandOutput["taskSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListTasksCommandInput,
  ListTasksCommandOutput,
  NonNullable<ListTasksCommandOutput["taskSummaries"]>[number]
>(IoTSiteWiseClient, ListTasksCommand, "nextToken", "nextToken", "maxResults", "taskSummaries");
