// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchFlowExecutionsCommand,
  SearchFlowExecutionsCommandInput,
  SearchFlowExecutionsCommandOutput,
} from "../commands/SearchFlowExecutionsCommand";
import { IoTThingsGraphClient } from "../IoTThingsGraphClient";
import type { IoTThingsGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchFlowExecutions: (
  config: IoTThingsGraphPaginationConfiguration,
  input: SearchFlowExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchFlowExecutionsCommandOutput, NonNullable<SearchFlowExecutionsCommandOutput["summaries"]>[number]> = createPaginator<
  IoTThingsGraphPaginationConfiguration,
  SearchFlowExecutionsCommandInput,
  SearchFlowExecutionsCommandOutput,
  NonNullable<SearchFlowExecutionsCommandOutput["summaries"]>[number]
>(IoTThingsGraphClient, SearchFlowExecutionsCommand, "nextToken", "nextToken", "maxResults", "summaries");
