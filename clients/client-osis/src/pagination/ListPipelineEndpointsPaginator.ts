// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPipelineEndpointsCommand,
  ListPipelineEndpointsCommandInput,
  ListPipelineEndpointsCommandOutput,
} from "../commands/ListPipelineEndpointsCommand";
import { OSISClient } from "../OSISClient";
import type { OSISPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelineEndpoints: (
  config: OSISPaginationConfiguration,
  input: ListPipelineEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelineEndpointsCommandOutput, NonNullable<ListPipelineEndpointsCommandOutput["PipelineEndpoints"]>[number]> = createPaginator<
  OSISPaginationConfiguration,
  ListPipelineEndpointsCommandInput,
  ListPipelineEndpointsCommandOutput,
  NonNullable<ListPipelineEndpointsCommandOutput["PipelineEndpoints"]>[number]
>(OSISClient, ListPipelineEndpointsCommand, "NextToken", "NextToken", "MaxResults", "PipelineEndpoints");
