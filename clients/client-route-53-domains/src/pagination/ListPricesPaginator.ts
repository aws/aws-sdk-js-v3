// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListPricesCommand, ListPricesCommandInput, ListPricesCommandOutput } from "../commands/ListPricesCommand";
import { Route53DomainsClient } from "../Route53DomainsClient";
import type { Route53DomainsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPrices: (
  config: Route53DomainsPaginationConfiguration,
  input: ListPricesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPricesCommandOutput, NonNullable<ListPricesCommandOutput["Prices"]>[number]> = createPaginator<
  Route53DomainsPaginationConfiguration,
  ListPricesCommandInput,
  ListPricesCommandOutput,
  NonNullable<ListPricesCommandOutput["Prices"]>[number]
>(Route53DomainsClient, ListPricesCommand, "Marker", "NextPageMarker", "MaxItems", "Prices");
