// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResolverQueryLogConfigAssociationsCommand,
  ListResolverQueryLogConfigAssociationsCommandInput,
  ListResolverQueryLogConfigAssociationsCommandOutput,
} from "../commands/ListResolverQueryLogConfigAssociationsCommand";
import { Route53ResolverClient } from "../Route53ResolverClient";
import type { Route53ResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResolverQueryLogConfigAssociations: (
  config: Route53ResolverPaginationConfiguration,
  input: ListResolverQueryLogConfigAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResolverQueryLogConfigAssociationsCommandOutput, NonNullable<ListResolverQueryLogConfigAssociationsCommandOutput["ResolverQueryLogConfigAssociations"]>[number]> = createPaginator<
  Route53ResolverPaginationConfiguration,
  ListResolverQueryLogConfigAssociationsCommandInput,
  ListResolverQueryLogConfigAssociationsCommandOutput,
  NonNullable<ListResolverQueryLogConfigAssociationsCommandOutput["ResolverQueryLogConfigAssociations"]>[number]
>(Route53ResolverClient, ListResolverQueryLogConfigAssociationsCommand, "NextToken", "NextToken", "MaxResults", "ResolverQueryLogConfigAssociations");
