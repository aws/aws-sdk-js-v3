// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIntegrationAssociationsCommand,
  ListIntegrationAssociationsCommandInput,
  ListIntegrationAssociationsCommandOutput,
} from "../commands/ListIntegrationAssociationsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntegrationAssociations: (
  config: ConnectPaginationConfiguration,
  input: ListIntegrationAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIntegrationAssociationsCommandOutput, NonNullable<ListIntegrationAssociationsCommandOutput["IntegrationAssociationSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListIntegrationAssociationsCommandInput,
  ListIntegrationAssociationsCommandOutput,
  NonNullable<ListIntegrationAssociationsCommandOutput["IntegrationAssociationSummaryList"]>[number]
>(ConnectClient, ListIntegrationAssociationsCommand, "NextToken", "NextToken", "MaxResults", "IntegrationAssociationSummaryList");
