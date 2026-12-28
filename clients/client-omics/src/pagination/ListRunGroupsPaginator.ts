// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRunGroupsCommand,
  ListRunGroupsCommandInput,
  ListRunGroupsCommandOutput,
} from "../commands/ListRunGroupsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRunGroups: (
  config: OmicsPaginationConfiguration,
  input: ListRunGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRunGroupsCommandOutput, NonNullable<ListRunGroupsCommandOutput["items"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListRunGroupsCommandInput,
  ListRunGroupsCommandOutput,
  NonNullable<ListRunGroupsCommandOutput["items"]>[number]
>(OmicsClient, ListRunGroupsCommand, "startingToken", "nextToken", "maxResults", "items");
