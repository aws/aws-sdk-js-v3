// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataIntegrationFlowExecutionsCommand,
  ListDataIntegrationFlowExecutionsCommandInput,
  ListDataIntegrationFlowExecutionsCommandOutput,
} from "../commands/ListDataIntegrationFlowExecutionsCommand";
import { SupplyChainClient } from "../SupplyChainClient";
import type { SupplyChainPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataIntegrationFlowExecutions: (
  config: SupplyChainPaginationConfiguration,
  input: ListDataIntegrationFlowExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataIntegrationFlowExecutionsCommandOutput, NonNullable<ListDataIntegrationFlowExecutionsCommandOutput["flowExecutions"]>[number]> = createPaginator<
  SupplyChainPaginationConfiguration,
  ListDataIntegrationFlowExecutionsCommandInput,
  ListDataIntegrationFlowExecutionsCommandOutput,
  NonNullable<ListDataIntegrationFlowExecutionsCommandOutput["flowExecutions"]>[number]
>(SupplyChainClient, ListDataIntegrationFlowExecutionsCommand, "nextToken", "nextToken", "maxResults", "flowExecutions");
