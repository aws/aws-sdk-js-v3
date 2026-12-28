// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListControlGroupsCommandOutput, NonNullable<ListControlGroupsCommandOutput["controlGroups"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListControlGroupsCommandInput,
  ListControlGroupsCommandOutput,
  NonNullable<ListControlGroupsCommandOutput["controlGroups"]>[number]
>(AssuranceClient, ListControlGroupsCommand, "nextToken", "nextToken", "maxResults", "controlGroups");
