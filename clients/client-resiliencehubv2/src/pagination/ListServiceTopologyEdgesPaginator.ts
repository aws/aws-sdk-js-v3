// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServiceTopologyEdgesCommand,
  ListServiceTopologyEdgesCommandInput,
  ListServiceTopologyEdgesCommandOutput,
} from "../commands/ListServiceTopologyEdgesCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceTopologyEdges: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListServiceTopologyEdgesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceTopologyEdgesCommandOutput, NonNullable<ListServiceTopologyEdgesCommandOutput["serviceTopologyEdgeSummaries"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListServiceTopologyEdgesCommandInput,
  ListServiceTopologyEdgesCommandOutput,
  NonNullable<ListServiceTopologyEdgesCommandOutput["serviceTopologyEdgeSummaries"]>[number]
>(Resiliencehubv2Client, ListServiceTopologyEdgesCommand, "nextToken", "nextToken", "maxResults", "serviceTopologyEdgeSummaries");
