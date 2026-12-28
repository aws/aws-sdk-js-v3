// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListEnvironmentConnectionsCommand,
  ListEnvironmentConnectionsCommandInput,
  ListEnvironmentConnectionsCommandOutput,
} from "../commands/ListEnvironmentConnectionsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnvironmentConnections: (
  config: AssurancePaginationConfiguration,
  input: ListEnvironmentConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnvironmentConnectionsCommandOutput, NonNullable<ListEnvironmentConnectionsCommandOutput["items"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListEnvironmentConnectionsCommandInput,
  ListEnvironmentConnectionsCommandOutput,
  NonNullable<ListEnvironmentConnectionsCommandOutput["items"]>[number]
>(AssuranceClient, ListEnvironmentConnectionsCommand, "nextToken", "nextToken", "maxResults", "items");
