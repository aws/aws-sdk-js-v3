// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListThreatsCommand, ListThreatsCommandInput, ListThreatsCommandOutput } from "../commands/ListThreatsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThreats: (
  config: SecurityAgentPaginationConfiguration,
  input: ListThreatsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThreatsCommandOutput, NonNullable<ListThreatsCommandOutput["threats"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListThreatsCommandInput,
  ListThreatsCommandOutput,
  NonNullable<ListThreatsCommandOutput["threats"]>[number]
>(SecurityAgentClient, ListThreatsCommand, "nextToken", "nextToken", "maxResults", "threats");
