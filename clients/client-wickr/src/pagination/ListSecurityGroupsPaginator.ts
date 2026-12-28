// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityGroupsCommand,
  ListSecurityGroupsCommandInput,
  ListSecurityGroupsCommandOutput,
} from "../commands/ListSecurityGroupsCommand";
import { WickrClient } from "../WickrClient";
import type { WickrPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityGroups: (
  config: WickrPaginationConfiguration,
  input: ListSecurityGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityGroupsCommandOutput, NonNullable<ListSecurityGroupsCommandOutput["securityGroups"]>[number]> = createPaginator<
  WickrPaginationConfiguration,
  ListSecurityGroupsCommandInput,
  ListSecurityGroupsCommandOutput,
  NonNullable<ListSecurityGroupsCommandOutput["securityGroups"]>[number]
>(WickrClient, ListSecurityGroupsCommand, "nextToken", "nextToken", "maxResults", "securityGroups");
