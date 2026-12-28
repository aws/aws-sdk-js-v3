// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListQueueEnvironmentsCommand,
  ListQueueEnvironmentsCommandInput,
  ListQueueEnvironmentsCommandOutput,
} from "../commands/ListQueueEnvironmentsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueueEnvironments: (
  config: DeadlinePaginationConfiguration,
  input: ListQueueEnvironmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueueEnvironmentsCommandOutput, NonNullable<ListQueueEnvironmentsCommandOutput["environments"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListQueueEnvironmentsCommandInput,
  ListQueueEnvironmentsCommandOutput,
  NonNullable<ListQueueEnvironmentsCommandOutput["environments"]>[number]
>(DeadlineClient, ListQueueEnvironmentsCommand, "nextToken", "nextToken", "maxResults", "environments");
