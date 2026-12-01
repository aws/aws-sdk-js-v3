// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListDiscoveredResourcesCommand,
  ListDiscoveredResourcesCommandInput,
  ListDiscoveredResourcesCommandOutput,
} from "../commands/ListDiscoveredResourcesCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDiscoveredResources: (
  config: AssurancePaginationConfiguration,
  input: ListDiscoveredResourcesCommandInput,
  ...rest: any[]
) => Paginator<ListDiscoveredResourcesCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListDiscoveredResourcesCommandInput,
  ListDiscoveredResourcesCommandOutput
>(AssuranceClient, ListDiscoveredResourcesCommand, "nextToken", "nextToken", "maxResults");
