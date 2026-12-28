// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AthenaClient } from "../AthenaClient";
import {
  ListDataCatalogsCommand,
  ListDataCatalogsCommandInput,
  ListDataCatalogsCommandOutput,
} from "../commands/ListDataCatalogsCommand";
import type { AthenaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataCatalogs: (
  config: AthenaPaginationConfiguration,
  input: ListDataCatalogsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataCatalogsCommandOutput, NonNullable<ListDataCatalogsCommandOutput["DataCatalogsSummary"]>[number]> = createPaginator<
  AthenaPaginationConfiguration,
  ListDataCatalogsCommandInput,
  ListDataCatalogsCommandOutput,
  NonNullable<ListDataCatalogsCommandOutput["DataCatalogsSummary"]>[number]
>(AthenaClient, ListDataCatalogsCommand, "NextToken", "NextToken", "MaxResults", "DataCatalogsSummary");
