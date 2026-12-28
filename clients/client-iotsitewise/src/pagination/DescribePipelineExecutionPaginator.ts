// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePipelineExecutionCommand,
  DescribePipelineExecutionCommandInput,
  DescribePipelineExecutionCommandOutput,
} from "../commands/DescribePipelineExecutionCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePipelineExecution: (
  config: IoTSiteWisePaginationConfiguration,
  input: DescribePipelineExecutionCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePipelineExecutionCommandOutput, NonNullable<DescribePipelineExecutionCommandOutput["computeNodeExecutionDetails"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  DescribePipelineExecutionCommandInput,
  DescribePipelineExecutionCommandOutput,
  NonNullable<DescribePipelineExecutionCommandOutput["computeNodeExecutionDetails"]>[number]
>(IoTSiteWiseClient, DescribePipelineExecutionCommand, "nextToken", "nextToken", "maxResults", "computeNodeExecutionDetails");
