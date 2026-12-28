// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResolverDnssecConfigsCommand,
  ListResolverDnssecConfigsCommandInput,
  ListResolverDnssecConfigsCommandOutput,
} from "../commands/ListResolverDnssecConfigsCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResolverDnssecConfigs: (
  config: Route53ResolverPaginationConfiguration,
  input: ListResolverDnssecConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResolverDnssecConfigsCommandOutput, NonNullable<ListResolverDnssecConfigsCommandOutput["ResolverDnssecConfigs"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListResolverDnssecConfigsCommandInput,
  ListResolverDnssecConfigsCommandOutput,
  NonNullable<ListResolverDnssecConfigsCommandOutput["ResolverDnssecConfigs"]>[number]
>(Route53ResolverClient, ListResolverDnssecConfigsCommand, "NextToken", "NextToken", "MaxResults", "ResolverDnssecConfigs");
