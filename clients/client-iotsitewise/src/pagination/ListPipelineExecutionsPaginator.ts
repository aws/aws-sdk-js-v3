// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPipelineExecutionsCommand,
  ListPipelineExecutionsCommandInput,
  ListPipelineExecutionsCommandOutput,
} from "../commands/ListPipelineExecutionsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelineExecutions: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListPipelineExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelineExecutionsCommandOutput, NonNullable<ListPipelineExecutionsCommandOutput["pipelineExecutionSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListPipelineExecutionsCommandInput,
  ListPipelineExecutionsCommandOutput,
  NonNullable<ListPipelineExecutionsCommandOutput["pipelineExecutionSummaries"]>[number]
>(IoTSiteWiseClient, ListPipelineExecutionsCommand, "nextToken", "nextToken", "maxResults", "pipelineExecutionSummaries");
