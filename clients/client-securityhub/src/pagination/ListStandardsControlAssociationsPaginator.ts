// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStandardsControlAssociationsCommand,
  ListStandardsControlAssociationsCommandInput,
  ListStandardsControlAssociationsCommandOutput,
} from "../commands/ListStandardsControlAssociationsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStandardsControlAssociations: (
  config: SecurityHubPaginationConfiguration,
  input: ListStandardsControlAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStandardsControlAssociationsCommandOutput, NonNullable<ListStandardsControlAssociationsCommandOutput["StandardsControlAssociationSummaries"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListStandardsControlAssociationsCommandInput,
  ListStandardsControlAssociationsCommandOutput,
  NonNullable<ListStandardsControlAssociationsCommandOutput["StandardsControlAssociationSummaries"]>[number]
>(SecurityHubClient, ListStandardsControlAssociationsCommand, "NextToken", "NextToken", "MaxResults", "StandardsControlAssociationSummaries");
