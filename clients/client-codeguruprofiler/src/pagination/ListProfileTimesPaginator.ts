// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeGuruProfilerClient } from "../CodeGuruProfilerClient";
import {
  ListProfileTimesCommand,
  ListProfileTimesCommandInput,
  ListProfileTimesCommandOutput,
} from "../commands/ListProfileTimesCommand";
import type { CodeGuruProfilerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProfileTimes: (
  config: CodeGuruProfilerPaginationConfiguration,
  input: ListProfileTimesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProfileTimesCommandOutput, NonNullable<ListProfileTimesCommandOutput["profileTimes"]>[number]> = createPaginator<
  CodeGuruProfilerPaginationConfiguration,
  ListProfileTimesCommandInput,
  ListProfileTimesCommandOutput,
  NonNullable<ListProfileTimesCommandOutput["profileTimes"]>[number]
>(CodeGuruProfilerClient, ListProfileTimesCommand, "nextToken", "nextToken", "maxResults", "profileTimes");
