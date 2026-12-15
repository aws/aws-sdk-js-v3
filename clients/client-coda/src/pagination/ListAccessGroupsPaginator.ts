// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { CODAClient } from "../CODAClient";
import {
  ListAccessGroupsCommand,
  ListAccessGroupsCommandInput,
  ListAccessGroupsCommandOutput,
} from "../commands/ListAccessGroupsCommand";
import type { CODAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessGroups: (
  config: CODAPaginationConfiguration,
  input: ListAccessGroupsCommandInput,
  ...rest: any[]
) => Paginator<ListAccessGroupsCommandOutput> = createPaginator<
  CODAPaginationConfiguration,
  ListAccessGroupsCommandInput,
  ListAccessGroupsCommandOutput
>(CODAClient, ListAccessGroupsCommand, "NextToken", "NextToken", "MaxResults");
