// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProvisionedProductPlansCommand,
  ListProvisionedProductPlansCommandInput,
  ListProvisionedProductPlansCommandOutput,
} from "../commands/ListProvisionedProductPlansCommand";
import { ServiceCatalogClient } from "../ServiceCatalogClient";
import type { ServiceCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProvisionedProductPlans: (
  config: ServiceCatalogPaginationConfiguration,
  input: ListProvisionedProductPlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProvisionedProductPlansCommandOutput, NonNullable<ListProvisionedProductPlansCommandOutput["ProvisionedProductPlans"]>[number]> = createPaginator<
  ServiceCatalogPaginationConfiguration,
  ListProvisionedProductPlansCommandInput,
  ListProvisionedProductPlansCommandOutput,
  NonNullable<ListProvisionedProductPlansCommandOutput["ProvisionedProductPlans"]>[number]
>(ServiceCatalogClient, ListProvisionedProductPlansCommand, "PageToken", "NextPageToken", "PageSize", "ProvisionedProductPlans");
