// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<GetResourceActivitiesQueryResultsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  GetResourceActivitiesQueryResultsCommandInput,
  GetResourceActivitiesQueryResultsCommandOutput
>(AssuranceClient, GetResourceActivitiesQueryResultsCommand, "nextToken", "nextToken", "maxResults");
