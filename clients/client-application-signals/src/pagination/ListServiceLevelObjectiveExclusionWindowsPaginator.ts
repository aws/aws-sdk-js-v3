// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationSignalsClient } from "../ApplicationSignalsClient";
import {
  ListServiceLevelObjectiveExclusionWindowsCommand,
  ListServiceLevelObjectiveExclusionWindowsCommandInput,
  ListServiceLevelObjectiveExclusionWindowsCommandOutput,
} from "../commands/ListServiceLevelObjectiveExclusionWindowsCommand";
import type { ApplicationSignalsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceLevelObjectiveExclusionWindows: (
  config: ApplicationSignalsPaginationConfiguration,
  input: ListServiceLevelObjectiveExclusionWindowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceLevelObjectiveExclusionWindowsCommandOutput, NonNullable<ListServiceLevelObjectiveExclusionWindowsCommandOutput["ExclusionWindows"]>[number]> = createPaginator<
  ApplicationSignalsPaginationConfiguration,
  ListServiceLevelObjectiveExclusionWindowsCommandInput,
  ListServiceLevelObjectiveExclusionWindowsCommandOutput,
  NonNullable<ListServiceLevelObjectiveExclusionWindowsCommandOutput["ExclusionWindows"]>[number]
>(ApplicationSignalsClient, ListServiceLevelObjectiveExclusionWindowsCommand, "NextToken", "NextToken", "MaxResults", "ExclusionWindows");
