// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFlowOperationsCommand,
  ListFlowOperationsCommandInput,
  ListFlowOperationsCommandOutput,
} from "../commands/ListFlowOperationsCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlowOperations: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListFlowOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowOperationsCommandOutput, NonNullable<ListFlowOperationsCommandOutput["FlowOperations"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListFlowOperationsCommandInput,
  ListFlowOperationsCommandOutput,
  NonNullable<ListFlowOperationsCommandOutput["FlowOperations"]>[number]
>(NetworkFirewallClient, ListFlowOperationsCommand, "NextToken", "NextToken", "MaxResults", "FlowOperations");
