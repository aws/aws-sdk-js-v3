// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CODAClient } from "../CODAClient";
import {
  ListCapabilityGrantsCommand,
  ListCapabilityGrantsCommandInput,
  ListCapabilityGrantsCommandOutput,
} from "../commands/ListCapabilityGrantsCommand";
import type { CODAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCapabilityGrants: (
  config: CODAPaginationConfiguration,
  input: ListCapabilityGrantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCapabilityGrantsCommandOutput, NonNullable<ListCapabilityGrantsCommandOutput["CapabilityGrants"]>[number]> = createPaginator<
  CODAPaginationConfiguration,
  ListCapabilityGrantsCommandInput,
  ListCapabilityGrantsCommandOutput,
  NonNullable<ListCapabilityGrantsCommandOutput["CapabilityGrants"]>[number]
>(CODAClient, ListCapabilityGrantsCommand, "NextToken", "NextToken", "MaxResults", "CapabilityGrants");
