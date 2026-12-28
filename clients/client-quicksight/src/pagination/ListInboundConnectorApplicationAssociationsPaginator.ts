// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInboundConnectorApplicationAssociationsCommand,
  ListInboundConnectorApplicationAssociationsCommandInput,
  ListInboundConnectorApplicationAssociationsCommandOutput,
} from "../commands/ListInboundConnectorApplicationAssociationsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInboundConnectorApplicationAssociations: (
  config: QuickSightPaginationConfiguration,
  input: ListInboundConnectorApplicationAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInboundConnectorApplicationAssociationsCommandOutput, NonNullable<ListInboundConnectorApplicationAssociationsCommandOutput["ApplicationAssociations"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListInboundConnectorApplicationAssociationsCommandInput,
  ListInboundConnectorApplicationAssociationsCommandOutput,
  NonNullable<ListInboundConnectorApplicationAssociationsCommandOutput["ApplicationAssociations"]>[number]
>(QuickSightClient, ListInboundConnectorApplicationAssociationsCommand, "NextToken", "NextToken", "MaxResults", "ApplicationAssociations");
