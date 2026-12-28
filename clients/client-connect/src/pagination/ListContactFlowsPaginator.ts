// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContactFlowsCommand,
  ListContactFlowsCommandInput,
  ListContactFlowsCommandOutput,
} from "../commands/ListContactFlowsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContactFlows: (
  config: ConnectPaginationConfiguration,
  input: ListContactFlowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContactFlowsCommandOutput, NonNullable<ListContactFlowsCommandOutput["ContactFlowSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListContactFlowsCommandInput,
  ListContactFlowsCommandOutput,
  NonNullable<ListContactFlowsCommandOutput["ContactFlowSummaryList"]>[number]
>(ConnectClient, ListContactFlowsCommand, "NextToken", "NextToken", "MaxResults", "ContactFlowSummaryList");
