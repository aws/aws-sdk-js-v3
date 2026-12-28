// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ViewBillingCommand, ViewBillingCommandInput, ViewBillingCommandOutput } from "../commands/ViewBillingCommand";
import { Route53DomainsClient } from "../Route53DomainsClient";
import type { Route53DomainsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateViewBilling: (
  config: Route53DomainsPaginationConfiguration,
  input: ViewBillingCommandInput,
  ...rest: any[]
) => ItemsPaginator<ViewBillingCommandOutput, NonNullable<ViewBillingCommandOutput["BillingRecords"]>[number]> = createPaginator<
  Route53DomainsPaginationConfiguration,
  ViewBillingCommandInput,
  ViewBillingCommandOutput,
  NonNullable<ViewBillingCommandOutput["BillingRecords"]>[number]
>(Route53DomainsClient, ViewBillingCommand, "Marker", "NextPageMarker", "MaxItems", "BillingRecords");
