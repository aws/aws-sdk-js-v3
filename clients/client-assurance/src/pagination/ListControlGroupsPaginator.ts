// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListControlGroupsCommand,
  ListControlGroupsCommandInput,
  ListControlGroupsCommandOutput,
} from "../commands/ListControlGroupsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListControlGroups: (
  config: AssurancePaginationConfiguration,
  input: ListControlGroupsCommandInput,
  ...rest: any[]
) => Paginator<ListControlGroupsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListControlGroupsCommandInput,
  ListControlGroupsCommandOutput
>(AssuranceClient, ListControlGroupsCommand, "nextToken", "nextToken", "maxResults");
