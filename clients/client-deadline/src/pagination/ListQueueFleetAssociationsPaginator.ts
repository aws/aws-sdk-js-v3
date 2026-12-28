// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListQueueFleetAssociationsCommand,
  ListQueueFleetAssociationsCommandInput,
  ListQueueFleetAssociationsCommandOutput,
} from "../commands/ListQueueFleetAssociationsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueueFleetAssociations: (
  config: DeadlinePaginationConfiguration,
  input: ListQueueFleetAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueueFleetAssociationsCommandOutput, NonNullable<ListQueueFleetAssociationsCommandOutput["queueFleetAssociations"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListQueueFleetAssociationsCommandInput,
  ListQueueFleetAssociationsCommandOutput,
  NonNullable<ListQueueFleetAssociationsCommandOutput["queueFleetAssociations"]>[number]
>(DeadlineClient, ListQueueFleetAssociationsCommand, "nextToken", "nextToken", "maxResults", "queueFleetAssociations");
