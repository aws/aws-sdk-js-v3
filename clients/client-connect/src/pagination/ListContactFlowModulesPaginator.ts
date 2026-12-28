// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContactFlowModulesCommand,
  ListContactFlowModulesCommandInput,
  ListContactFlowModulesCommandOutput,
} from "../commands/ListContactFlowModulesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContactFlowModules: (
  config: ConnectPaginationConfiguration,
  input: ListContactFlowModulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContactFlowModulesCommandOutput, NonNullable<ListContactFlowModulesCommandOutput["ContactFlowModulesSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListContactFlowModulesCommandInput,
  ListContactFlowModulesCommandOutput,
  NonNullable<ListContactFlowModulesCommandOutput["ContactFlowModulesSummaryList"]>[number]
>(ConnectClient, ListContactFlowModulesCommand, "NextToken", "NextToken", "MaxResults", "ContactFlowModulesSummaryList");
