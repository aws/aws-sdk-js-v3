// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetBehaviorModelTrainingSummariesCommand,
  GetBehaviorModelTrainingSummariesCommandInput,
  GetBehaviorModelTrainingSummariesCommandOutput,
} from "../commands/GetBehaviorModelTrainingSummariesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetBehaviorModelTrainingSummaries: (
  config: IoTPaginationConfiguration,
  input: GetBehaviorModelTrainingSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetBehaviorModelTrainingSummariesCommandOutput, NonNullable<GetBehaviorModelTrainingSummariesCommandOutput["summaries"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  GetBehaviorModelTrainingSummariesCommandInput,
  GetBehaviorModelTrainingSummariesCommandOutput,
  NonNullable<GetBehaviorModelTrainingSummariesCommandOutput["summaries"]>[number]
>(IoTClient, GetBehaviorModelTrainingSummariesCommand, "nextToken", "nextToken", "maxResults", "summaries");
