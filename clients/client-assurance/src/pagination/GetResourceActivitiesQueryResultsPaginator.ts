// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  GetResourceActivitiesQueryResultsCommand,
  GetResourceActivitiesQueryResultsCommandInput,
  GetResourceActivitiesQueryResultsCommandOutput,
} from "../commands/GetResourceActivitiesQueryResultsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetResourceActivitiesQueryResults: (
  config: AssurancePaginationConfiguration,
  input: GetResourceActivitiesQueryResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetResourceActivitiesQueryResultsCommandOutput, NonNullable<GetResourceActivitiesQueryResultsCommandOutput["entries"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  GetResourceActivitiesQueryResultsCommandInput,
  GetResourceActivitiesQueryResultsCommandOutput,
  NonNullable<GetResourceActivitiesQueryResultsCommandOutput["entries"]>[number]
>(AssuranceClient, GetResourceActivitiesQueryResultsCommand, "nextToken", "nextToken", "maxResults", "entries");
