// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPipelineEndpointConnectionsCommand,
  ListPipelineEndpointConnectionsCommandInput,
  ListPipelineEndpointConnectionsCommandOutput,
} from "../commands/ListPipelineEndpointConnectionsCommand";
import { OSISClient } from "../OSISClient";
import type { OSISPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelineEndpointConnections: (
  config: OSISPaginationConfiguration,
  input: ListPipelineEndpointConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelineEndpointConnectionsCommandOutput, NonNullable<ListPipelineEndpointConnectionsCommandOutput["PipelineEndpointConnections"]>[number]> = createPaginator<
  OSISPaginationConfiguration,
  ListPipelineEndpointConnectionsCommandInput,
  ListPipelineEndpointConnectionsCommandOutput,
  NonNullable<ListPipelineEndpointConnectionsCommandOutput["PipelineEndpointConnections"]>[number]
>(OSISClient, ListPipelineEndpointConnectionsCommand, "NextToken", "NextToken", "MaxResults", "PipelineEndpointConnections");
