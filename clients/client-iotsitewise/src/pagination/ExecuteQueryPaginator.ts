// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ExecuteQueryCommand,
  ExecuteQueryCommandInput,
  ExecuteQueryCommandOutput,
} from "../commands/ExecuteQueryCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateExecuteQuery: (
  config: IoTSiteWisePaginationConfiguration,
  input: ExecuteQueryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ExecuteQueryCommandOutput, NonNullable<ExecuteQueryCommandOutput["rows"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ExecuteQueryCommandInput,
  ExecuteQueryCommandOutput,
  NonNullable<ExecuteQueryCommandOutput["rows"]>[number]
>(IoTSiteWiseClient, ExecuteQueryCommand, "nextToken", "nextToken", "maxResults", "rows");
