// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContactFlowModuleAliasesCommand,
  ListContactFlowModuleAliasesCommandInput,
  ListContactFlowModuleAliasesCommandOutput,
} from "../commands/ListContactFlowModuleAliasesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContactFlowModuleAliases: (
  config: ConnectPaginationConfiguration,
  input: ListContactFlowModuleAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContactFlowModuleAliasesCommandOutput, NonNullable<ListContactFlowModuleAliasesCommandOutput["ContactFlowModuleAliasSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListContactFlowModuleAliasesCommandInput,
  ListContactFlowModuleAliasesCommandOutput,
  NonNullable<ListContactFlowModuleAliasesCommandOutput["ContactFlowModuleAliasSummaryList"]>[number]
>(ConnectClient, ListContactFlowModuleAliasesCommand, "NextToken", "NextToken", "MaxResults", "ContactFlowModuleAliasSummaryList");
