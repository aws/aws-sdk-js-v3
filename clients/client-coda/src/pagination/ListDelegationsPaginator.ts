// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CODAClient } from "../CODAClient";
import {
  ListDelegationsCommand,
  ListDelegationsCommandInput,
  ListDelegationsCommandOutput,
} from "../commands/ListDelegationsCommand";
import type { CODAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDelegations: (
  config: CODAPaginationConfiguration,
  input: ListDelegationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDelegationsCommandOutput, NonNullable<ListDelegationsCommandOutput["Delegations"]>[number]> = createPaginator<
  CODAPaginationConfiguration,
  ListDelegationsCommandInput,
  ListDelegationsCommandOutput,
  NonNullable<ListDelegationsCommandOutput["Delegations"]>[number]
>(CODAClient, ListDelegationsCommand, "NextToken", "NextToken", "MaxResults", "Delegations");
