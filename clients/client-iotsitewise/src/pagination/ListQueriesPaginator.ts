// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListQueriesCommand, ListQueriesCommandInput, ListQueriesCommandOutput } from "../commands/ListQueriesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueries: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListQueriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueriesCommandOutput, NonNullable<ListQueriesCommandOutput["queries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListQueriesCommandInput,
  ListQueriesCommandOutput,
  NonNullable<ListQueriesCommandOutput["queries"]>[number]
>(IoTSiteWiseClient, ListQueriesCommand, "nextToken", "nextToken", "maxResults", "queries");
