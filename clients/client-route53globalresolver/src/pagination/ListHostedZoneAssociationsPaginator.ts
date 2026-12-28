// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHostedZoneAssociationsCommand,
  ListHostedZoneAssociationsCommandInput,
  ListHostedZoneAssociationsCommandOutput,
} from "../commands/ListHostedZoneAssociationsCommand";
import { Route53GlobalResolverClient } from "../Route53GlobalResolverClient";
import type { Route53GlobalResolverPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHostedZoneAssociations: (
  config: Route53GlobalResolverPaginationConfiguration,
  input: ListHostedZoneAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHostedZoneAssociationsCommandOutput, NonNullable<ListHostedZoneAssociationsCommandOutput["hostedZoneAssociations"]>[number]> = createPaginator<
  Route53GlobalResolverPaginationConfiguration,
  ListHostedZoneAssociationsCommandInput,
  ListHostedZoneAssociationsCommandOutput,
  NonNullable<ListHostedZoneAssociationsCommandOutput["hostedZoneAssociations"]>[number]
>(Route53GlobalResolverClient, ListHostedZoneAssociationsCommand, "nextToken", "nextToken", "maxResults", "hostedZoneAssociations");
