// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ScanProvisionedProductsCommand,
  ScanProvisionedProductsCommandInput,
  ScanProvisionedProductsCommandOutput,
} from "../commands/ScanProvisionedProductsCommand";
import { ServiceCatalogClient } from "../ServiceCatalogClient";
import type { ServiceCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateScanProvisionedProducts: (
  config: ServiceCatalogPaginationConfiguration,
  input: ScanProvisionedProductsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ScanProvisionedProductsCommandOutput, NonNullable<ScanProvisionedProductsCommandOutput["ProvisionedProducts"]>[number]> = createPaginator<
  ServiceCatalogPaginationConfiguration,
  ScanProvisionedProductsCommandInput,
  ScanProvisionedProductsCommandOutput,
  NonNullable<ScanProvisionedProductsCommandOutput["ProvisionedProducts"]>[number]
>(ServiceCatalogClient, ScanProvisionedProductsCommand, "PageToken", "NextPageToken", "PageSize", "ProvisionedProducts");
