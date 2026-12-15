// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListControlResourcesCommand,
  ListControlResourcesCommandInput,
  ListControlResourcesCommandOutput,
} from "../commands/ListControlResourcesCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListControlResources: (
  config: AssurancePaginationConfiguration,
  input: ListControlResourcesCommandInput,
  ...rest: any[]
) => Paginator<ListControlResourcesCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListControlResourcesCommandInput,
  ListControlResourcesCommandOutput
>(AssuranceClient, ListControlResourcesCommand, "nextToken", "nextToken", "maxResults");
