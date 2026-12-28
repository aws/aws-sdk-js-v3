// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchContactFlowsCommand,
  SearchContactFlowsCommandInput,
  SearchContactFlowsCommandOutput,
} from "../commands/SearchContactFlowsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchContactFlows: (
  config: ConnectPaginationConfiguration,
  input: SearchContactFlowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchContactFlowsCommandOutput, NonNullable<SearchContactFlowsCommandOutput["ContactFlows"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchContactFlowsCommandInput,
  SearchContactFlowsCommandOutput,
  NonNullable<SearchContactFlowsCommandOutput["ContactFlows"]>[number]
>(ConnectClient, SearchContactFlowsCommand, "NextToken", "NextToken", "MaxResults", "ContactFlows");
