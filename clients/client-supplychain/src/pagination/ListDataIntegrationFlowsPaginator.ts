// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataIntegrationFlowsCommand,
  ListDataIntegrationFlowsCommandInput,
  ListDataIntegrationFlowsCommandOutput,
} from "../commands/ListDataIntegrationFlowsCommand";
import { SupplyChainClient } from "../SupplyChainClient";
import type { SupplyChainPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataIntegrationFlows: (
  config: SupplyChainPaginationConfiguration,
  input: ListDataIntegrationFlowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataIntegrationFlowsCommandOutput, NonNullable<ListDataIntegrationFlowsCommandOutput["flows"]>[number]> = createPaginator<
  SupplyChainPaginationConfiguration,
  ListDataIntegrationFlowsCommandInput,
  ListDataIntegrationFlowsCommandOutput,
  NonNullable<ListDataIntegrationFlowsCommandOutput["flows"]>[number]
>(SupplyChainClient, ListDataIntegrationFlowsCommand, "nextToken", "nextToken", "maxResults", "flows");
