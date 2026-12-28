// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListGroupsCommand, ListGroupsCommandInput, ListGroupsCommandOutput } from "../commands/ListGroupsCommand";
import { ResourceGroupsClient } from "../ResourceGroupsClient";
import type { ResourceGroupsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroups: (
  config: ResourceGroupsPaginationConfiguration,
  input: ListGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupsCommandOutput, NonNullable<ListGroupsCommandOutput["GroupIdentifiers"]>[number]> = createPaginator<
  ResourceGroupsPaginationConfiguration,
  ListGroupsCommandInput,
  ListGroupsCommandOutput,
  NonNullable<ListGroupsCommandOutput["GroupIdentifiers"]>[number]
>(ResourceGroupsClient, ListGroupsCommand, "NextToken", "NextToken", "MaxResults", "GroupIdentifiers");
