// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListEventsCommand, ListEventsCommandInput, ListEventsCommandOutput } from "../commands/ListEventsCommand";
import { DevOpsGuruClient } from "../DevOpsGuruClient";
import type { DevOpsGuruPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEvents: (
  config: DevOpsGuruPaginationConfiguration,
  input: ListEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventsCommandOutput, NonNullable<ListEventsCommandOutput["Events"]>[number]> = createPaginator<
  DevOpsGuruPaginationConfiguration,
  ListEventsCommandInput,
  ListEventsCommandOutput,
  NonNullable<ListEventsCommandOutput["Events"]>[number]
>(DevOpsGuruClient, ListEventsCommand, "NextToken", "NextToken", "MaxResults", "Events");
