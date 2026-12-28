// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOutpostResolversCommand,
  ListOutpostResolversCommandInput,
  ListOutpostResolversCommandOutput,
} from "../commands/ListOutpostResolversCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOutpostResolvers: (
  config: Route53ResolverPaginationConfiguration,
  input: ListOutpostResolversCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOutpostResolversCommandOutput, NonNullable<ListOutpostResolversCommandOutput["OutpostResolvers"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListOutpostResolversCommandInput,
  ListOutpostResolversCommandOutput,
  NonNullable<ListOutpostResolversCommandOutput["OutpostResolvers"]>[number]
>(Route53ResolverClient, ListOutpostResolversCommand, "NextToken", "NextToken", "MaxResults", "OutpostResolvers");
