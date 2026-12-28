// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContactFlowModuleVersionsCommand,
  ListContactFlowModuleVersionsCommandInput,
  ListContactFlowModuleVersionsCommandOutput,
} from "../commands/ListContactFlowModuleVersionsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContactFlowModuleVersions: (
  config: ConnectPaginationConfiguration,
  input: ListContactFlowModuleVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContactFlowModuleVersionsCommandOutput, NonNullable<ListContactFlowModuleVersionsCommandOutput["ContactFlowModuleVersionSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListContactFlowModuleVersionsCommandInput,
  ListContactFlowModuleVersionsCommandOutput,
  NonNullable<ListContactFlowModuleVersionsCommandOutput["ContactFlowModuleVersionSummaryList"]>[number]
>(ConnectClient, ListContactFlowModuleVersionsCommand, "NextToken", "NextToken", "MaxResults", "ContactFlowModuleVersionSummaryList");
