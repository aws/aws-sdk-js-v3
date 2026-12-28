// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGlobalResolversCommand,
  ListGlobalResolversCommandInput,
  ListGlobalResolversCommandOutput,
} from "../commands/ListGlobalResolversCommand";
import { Route53GlobalResolverClient } from "../Route53GlobalResolverClient";
import type { Route53GlobalResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGlobalResolvers: (
  config: Route53GlobalResolverPaginationConfiguration,
  input: ListGlobalResolversCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGlobalResolversCommandOutput, NonNullable<ListGlobalResolversCommandOutput["globalResolvers"]>[number]> = createPaginator<
  Route53GlobalResolverPaginationConfiguration,
  ListGlobalResolversCommandInput,
  ListGlobalResolversCommandOutput,
  NonNullable<ListGlobalResolversCommandOutput["globalResolvers"]>[number]
>(Route53GlobalResolverClient, ListGlobalResolversCommand, "nextToken", "nextToken", "maxResults", "globalResolvers");
