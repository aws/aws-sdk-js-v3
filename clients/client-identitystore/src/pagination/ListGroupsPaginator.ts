// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListGroupsCommand, ListGroupsCommandInput, ListGroupsCommandOutput } from "../commands/ListGroupsCommand";
import { IdentitystoreClient } from "../IdentitystoreClient";
import type { IdentitystorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGroups: (
  config: IdentitystorePaginationConfiguration,
  input: ListGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGroupsCommandOutput, NonNullable<ListGroupsCommandOutput["Groups"]>[number]> = createPaginator<
  IdentitystorePaginationConfiguration,
  ListGroupsCommandInput,
  ListGroupsCommandOutput,
  NonNullable<ListGroupsCommandOutput["Groups"]>[number]
>(IdentitystoreClient, ListGroupsCommand, "NextToken", "NextToken", "MaxResults", "Groups");
