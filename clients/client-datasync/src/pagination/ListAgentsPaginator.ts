// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListAgentsCommand, ListAgentsCommandInput, ListAgentsCommandOutput } from "../commands/ListAgentsCommand";
import { DataSyncClient } from "../DataSyncClient";
import type { DataSyncPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgents: (
  config: DataSyncPaginationConfiguration,
  input: ListAgentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAgentsCommandOutput, NonNullable<ListAgentsCommandOutput["Agents"]>[number]> = createPaginator<
  DataSyncPaginationConfiguration,
  ListAgentsCommandInput,
  ListAgentsCommandOutput,
  NonNullable<ListAgentsCommandOutput["Agents"]>[number]
>(DataSyncClient, ListAgentsCommand, "NextToken", "NextToken", "MaxResults", "Agents");
