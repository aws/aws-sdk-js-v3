// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListJobExecutionsForJobCommand,
  ListJobExecutionsForJobCommandInput,
  ListJobExecutionsForJobCommandOutput,
} from "../commands/ListJobExecutionsForJobCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobExecutionsForJob: (
  config: IoTPaginationConfiguration,
  input: ListJobExecutionsForJobCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobExecutionsForJobCommandOutput, NonNullable<ListJobExecutionsForJobCommandOutput["executionSummaries"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListJobExecutionsForJobCommandInput,
  ListJobExecutionsForJobCommandOutput,
  NonNullable<ListJobExecutionsForJobCommandOutput["executionSummaries"]>[number]
>(IoTClient, ListJobExecutionsForJobCommand, "nextToken", "nextToken", "maxResults", "executionSummaries");
