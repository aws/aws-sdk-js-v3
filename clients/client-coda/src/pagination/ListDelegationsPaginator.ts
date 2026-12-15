// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListDelegationsCommandOutput> = createPaginator<
  CODAPaginationConfiguration,
  ListDelegationsCommandInput,
  ListDelegationsCommandOutput
>(CODAClient, ListDelegationsCommand, "NextToken", "NextToken", "MaxResults");
