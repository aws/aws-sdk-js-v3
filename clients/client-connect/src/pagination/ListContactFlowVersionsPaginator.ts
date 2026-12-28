// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContactFlowVersionsCommand,
  ListContactFlowVersionsCommandInput,
  ListContactFlowVersionsCommandOutput,
} from "../commands/ListContactFlowVersionsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContactFlowVersions: (
  config: ConnectPaginationConfiguration,
  input: ListContactFlowVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContactFlowVersionsCommandOutput, NonNullable<ListContactFlowVersionsCommandOutput["ContactFlowVersionSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListContactFlowVersionsCommandInput,
  ListContactFlowVersionsCommandOutput,
  NonNullable<ListContactFlowVersionsCommandOutput["ContactFlowVersionSummaryList"]>[number]
>(ConnectClient, ListContactFlowVersionsCommand, "NextToken", "NextToken", "MaxResults", "ContactFlowVersionSummaryList");
