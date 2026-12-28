// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListQueueLimitAssociationsCommand,
  ListQueueLimitAssociationsCommandInput,
  ListQueueLimitAssociationsCommandOutput,
} from "../commands/ListQueueLimitAssociationsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueueLimitAssociations: (
  config: DeadlinePaginationConfiguration,
  input: ListQueueLimitAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueueLimitAssociationsCommandOutput, NonNullable<ListQueueLimitAssociationsCommandOutput["queueLimitAssociations"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListQueueLimitAssociationsCommandInput,
  ListQueueLimitAssociationsCommandOutput,
  NonNullable<ListQueueLimitAssociationsCommandOutput["queueLimitAssociations"]>[number]
>(DeadlineClient, ListQueueLimitAssociationsCommand, "nextToken", "nextToken", "maxResults", "queueLimitAssociations");
