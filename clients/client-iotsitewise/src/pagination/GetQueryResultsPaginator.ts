// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetQueryResultsCommand,
  GetQueryResultsCommandInput,
  GetQueryResultsCommandOutput,
} from "../commands/GetQueryResultsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetQueryResults: (
  config: IoTSiteWisePaginationConfiguration,
  input: GetQueryResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetQueryResultsCommandOutput, NonNullable<GetQueryResultsCommandOutput["rows"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  GetQueryResultsCommandInput,
  GetQueryResultsCommandOutput,
  NonNullable<GetQueryResultsCommandOutput["rows"]>[number]
>(IoTSiteWiseClient, GetQueryResultsCommand, "nextToken", "nextToken", "maxResults", "rows");
