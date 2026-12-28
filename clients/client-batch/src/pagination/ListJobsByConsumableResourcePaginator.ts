// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BatchClient } from "../BatchClient";
import {
  ListJobsByConsumableResourceCommand,
  ListJobsByConsumableResourceCommandInput,
  ListJobsByConsumableResourceCommandOutput,
} from "../commands/ListJobsByConsumableResourceCommand";
import type { BatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobsByConsumableResource: (
  config: BatchPaginationConfiguration,
  input: ListJobsByConsumableResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobsByConsumableResourceCommandOutput, NonNullable<ListJobsByConsumableResourceCommandOutput["jobs"]>[number]> = createPaginator<
  BatchPaginationConfiguration,
  ListJobsByConsumableResourceCommandInput,
  ListJobsByConsumableResourceCommandOutput,
  NonNullable<ListJobsByConsumableResourceCommandOutput["jobs"]>[number]
>(BatchClient, ListJobsByConsumableResourceCommand, "nextToken", "nextToken", "maxResults", "jobs");
