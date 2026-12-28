// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPipelinesCommand,
  ListPipelinesCommandInput,
  ListPipelinesCommandOutput,
} from "../commands/ListPipelinesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelines: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListPipelinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelinesCommandOutput, NonNullable<ListPipelinesCommandOutput["pipelineSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListPipelinesCommandInput,
  ListPipelinesCommandOutput,
  NonNullable<ListPipelinesCommandOutput["pipelineSummaries"]>[number]
>(IoTSiteWiseClient, ListPipelinesCommand, "nextToken", "nextToken", "maxResults", "pipelineSummaries");
