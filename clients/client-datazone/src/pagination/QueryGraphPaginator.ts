// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { QueryGraphCommand, QueryGraphCommandInput, QueryGraphCommandOutput } from "../commands/QueryGraphCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateQueryGraph: (
  config: DataZonePaginationConfiguration,
  input: QueryGraphCommandInput,
  ...rest: any[]
) => ItemsPaginator<QueryGraphCommandOutput, NonNullable<QueryGraphCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  QueryGraphCommandInput,
  QueryGraphCommandOutput,
  NonNullable<QueryGraphCommandOutput["items"]>[number]
>(DataZoneClient, QueryGraphCommand, "nextToken", "nextToken", "maxResults", "items");
