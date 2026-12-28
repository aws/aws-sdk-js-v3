// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListClusterEventsCommand,
  ListClusterEventsCommandInput,
  ListClusterEventsCommandOutput,
} from "../commands/ListClusterEventsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListClusterEvents: (
  config: SageMakerPaginationConfiguration,
  input: ListClusterEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListClusterEventsCommandOutput, NonNullable<ListClusterEventsCommandOutput["Events"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListClusterEventsCommandInput,
  ListClusterEventsCommandOutput,
  NonNullable<ListClusterEventsCommandOutput["Events"]>[number]
>(SageMakerClient, ListClusterEventsCommand, "NextToken", "NextToken", "MaxResults", "Events");
