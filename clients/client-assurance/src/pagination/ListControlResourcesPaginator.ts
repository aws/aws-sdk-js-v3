// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListControlResourcesCommandOutput, NonNullable<ListControlResourcesCommandOutput["resources"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListControlResourcesCommandInput,
  ListControlResourcesCommandOutput,
  NonNullable<ListControlResourcesCommandOutput["resources"]>[number]
>(AssuranceClient, ListControlResourcesCommand, "nextToken", "nextToken", "maxResults", "resources");
