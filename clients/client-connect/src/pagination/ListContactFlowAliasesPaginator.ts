// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContactFlowAliasesCommand,
  ListContactFlowAliasesCommandInput,
  ListContactFlowAliasesCommandOutput,
} from "../commands/ListContactFlowAliasesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContactFlowAliases: (
  config: ConnectPaginationConfiguration,
  input: ListContactFlowAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContactFlowAliasesCommandOutput, NonNullable<ListContactFlowAliasesCommandOutput["ContactFlowAliasSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListContactFlowAliasesCommandInput,
  ListContactFlowAliasesCommandOutput,
  NonNullable<ListContactFlowAliasesCommandOutput["ContactFlowAliasSummaryList"]>[number]
>(ConnectClient, ListContactFlowAliasesCommand, "NextToken", "NextToken", "MaxResults", "ContactFlowAliasSummaryList");
