// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationSignalsClient } from "../ApplicationSignalsClient";
import {
  ListServiceLevelObjectivesCommand,
  ListServiceLevelObjectivesCommandInput,
  ListServiceLevelObjectivesCommandOutput,
} from "../commands/ListServiceLevelObjectivesCommand";
import type { ApplicationSignalsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceLevelObjectives: (
  config: ApplicationSignalsPaginationConfiguration,
  input: ListServiceLevelObjectivesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceLevelObjectivesCommandOutput, NonNullable<ListServiceLevelObjectivesCommandOutput["SloSummaries"]>[number]> = createPaginator<
  ApplicationSignalsPaginationConfiguration,
  ListServiceLevelObjectivesCommandInput,
  ListServiceLevelObjectivesCommandOutput,
  NonNullable<ListServiceLevelObjectivesCommandOutput["SloSummaries"]>[number]
>(ApplicationSignalsClient, ListServiceLevelObjectivesCommand, "NextToken", "NextToken", "MaxResults", "SloSummaries");
