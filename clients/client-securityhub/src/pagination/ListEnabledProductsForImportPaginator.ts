// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEnabledProductsForImportCommand,
  ListEnabledProductsForImportCommandInput,
  ListEnabledProductsForImportCommandOutput,
} from "../commands/ListEnabledProductsForImportCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEnabledProductsForImport: (
  config: SecurityHubPaginationConfiguration,
  input: ListEnabledProductsForImportCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEnabledProductsForImportCommandOutput, NonNullable<ListEnabledProductsForImportCommandOutput["ProductSubscriptions"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListEnabledProductsForImportCommandInput,
  ListEnabledProductsForImportCommandOutput,
  NonNullable<ListEnabledProductsForImportCommandOutput["ProductSubscriptions"]>[number]
>(SecurityHubClient, ListEnabledProductsForImportCommand, "NextToken", "NextToken", "MaxResults", "ProductSubscriptions");
