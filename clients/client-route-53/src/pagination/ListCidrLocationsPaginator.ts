// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCidrLocationsCommand,
  ListCidrLocationsCommandInput,
  ListCidrLocationsCommandOutput,
} from "../commands/ListCidrLocationsCommand";
import { Route53Client } from "../Route53Client";
import type { Route53PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCidrLocations: (
  config: Route53PaginationConfiguration,
  input: ListCidrLocationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCidrLocationsCommandOutput, NonNullable<ListCidrLocationsCommandOutput["CidrLocations"]>[number]> = createPaginator<
  Route53PaginationConfiguration,
  ListCidrLocationsCommandInput,
  ListCidrLocationsCommandOutput,
  NonNullable<ListCidrLocationsCommandOutput["CidrLocations"]>[number]
>(Route53Client, ListCidrLocationsCommand, "NextToken", "NextToken", "MaxResults", "CidrLocations");
