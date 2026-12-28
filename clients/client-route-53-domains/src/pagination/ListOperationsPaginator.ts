// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOperationsCommand,
  ListOperationsCommandInput,
  ListOperationsCommandOutput,
} from "../commands/ListOperationsCommand";
import { Route53DomainsClient } from "../Route53DomainsClient";
import type { Route53DomainsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOperations: (
  config: Route53DomainsPaginationConfiguration,
  input: ListOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOperationsCommandOutput, NonNullable<ListOperationsCommandOutput["Operations"]>[number]> = createPaginator<
  Route53DomainsPaginationConfiguration,
  ListOperationsCommandInput,
  ListOperationsCommandOutput,
  NonNullable<ListOperationsCommandOutput["Operations"]>[number]
>(Route53DomainsClient, ListOperationsCommand, "Marker", "NextPageMarker", "MaxItems", "Operations");
