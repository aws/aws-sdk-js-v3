// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOpsItemEventsCommand,
  ListOpsItemEventsCommandInput,
  ListOpsItemEventsCommandOutput,
} from "../commands/ListOpsItemEventsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOpsItemEvents: (
  config: SSMPaginationConfiguration,
  input: ListOpsItemEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOpsItemEventsCommandOutput, NonNullable<ListOpsItemEventsCommandOutput["Summaries"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListOpsItemEventsCommandInput,
  ListOpsItemEventsCommandOutput,
  NonNullable<ListOpsItemEventsCommandOutput["Summaries"]>[number]
>(SSMClient, ListOpsItemEventsCommand, "NextToken", "NextToken", "MaxResults", "Summaries");
