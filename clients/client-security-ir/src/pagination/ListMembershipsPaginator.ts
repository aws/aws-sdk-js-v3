// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMembershipsCommand,
  ListMembershipsCommandInput,
  ListMembershipsCommandOutput,
} from "../commands/ListMembershipsCommand";
import { SecurityIRClient } from "../SecurityIRClient";
import type { SecurityIRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMemberships: (
  config: SecurityIRPaginationConfiguration,
  input: ListMembershipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMembershipsCommandOutput, NonNullable<ListMembershipsCommandOutput["items"]>[number]> = createPaginator<
  SecurityIRPaginationConfiguration,
  ListMembershipsCommandInput,
  ListMembershipsCommandOutput,
  NonNullable<ListMembershipsCommandOutput["items"]>[number]
>(SecurityIRClient, ListMembershipsCommand, "nextToken", "nextToken", "maxResults", "items");
