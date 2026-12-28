// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPolicyGrantsCommand,
  ListPolicyGrantsCommandInput,
  ListPolicyGrantsCommandOutput,
} from "../commands/ListPolicyGrantsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyGrants: (
  config: DataZonePaginationConfiguration,
  input: ListPolicyGrantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyGrantsCommandOutput, NonNullable<ListPolicyGrantsCommandOutput["grantList"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListPolicyGrantsCommandInput,
  ListPolicyGrantsCommandOutput,
  NonNullable<ListPolicyGrantsCommandOutput["grantList"]>[number]
>(DataZoneClient, ListPolicyGrantsCommand, "nextToken", "nextToken", "maxResults", "grantList");
