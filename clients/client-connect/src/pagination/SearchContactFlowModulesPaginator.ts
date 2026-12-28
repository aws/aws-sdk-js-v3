// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchContactFlowModulesCommand,
  SearchContactFlowModulesCommandInput,
  SearchContactFlowModulesCommandOutput,
} from "../commands/SearchContactFlowModulesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchContactFlowModules: (
  config: ConnectPaginationConfiguration,
  input: SearchContactFlowModulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchContactFlowModulesCommandOutput, NonNullable<SearchContactFlowModulesCommandOutput["ContactFlowModules"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchContactFlowModulesCommandInput,
  SearchContactFlowModulesCommandOutput,
  NonNullable<SearchContactFlowModulesCommandOutput["ContactFlowModules"]>[number]
>(ConnectClient, SearchContactFlowModulesCommand, "NextToken", "NextToken", "MaxResults", "ContactFlowModules");
