// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFlowOperationResultsCommand,
  ListFlowOperationResultsCommandInput,
  ListFlowOperationResultsCommandOutput,
} from "../commands/ListFlowOperationResultsCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlowOperationResults: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListFlowOperationResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowOperationResultsCommandOutput, NonNullable<ListFlowOperationResultsCommandOutput["Flows"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListFlowOperationResultsCommandInput,
  ListFlowOperationResultsCommandOutput,
  NonNullable<ListFlowOperationResultsCommandOutput["Flows"]>[number]
>(NetworkFirewallClient, ListFlowOperationResultsCommand, "NextToken", "NextToken", "MaxResults", "Flows");
