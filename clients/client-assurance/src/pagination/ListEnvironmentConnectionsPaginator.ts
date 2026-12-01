// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListEnvironmentConnectionsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListEnvironmentConnectionsCommandInput,
  ListEnvironmentConnectionsCommandOutput
>(AssuranceClient, ListEnvironmentConnectionsCommand, "nextToken", "nextToken", "maxResults");
