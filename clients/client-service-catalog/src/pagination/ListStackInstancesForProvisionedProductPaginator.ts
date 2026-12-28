// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStackInstancesForProvisionedProductCommand,
  ListStackInstancesForProvisionedProductCommandInput,
  ListStackInstancesForProvisionedProductCommandOutput,
} from "../commands/ListStackInstancesForProvisionedProductCommand";
import { ServiceCatalogClient } from "../ServiceCatalogClient";
import type { ServiceCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStackInstancesForProvisionedProduct: (
  config: ServiceCatalogPaginationConfiguration,
  input: ListStackInstancesForProvisionedProductCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStackInstancesForProvisionedProductCommandOutput, NonNullable<ListStackInstancesForProvisionedProductCommandOutput["StackInstances"]>[number]> = createPaginator<
  ServiceCatalogPaginationConfiguration,
  ListStackInstancesForProvisionedProductCommandInput,
  ListStackInstancesForProvisionedProductCommandOutput,
  NonNullable<ListStackInstancesForProvisionedProductCommandOutput["StackInstances"]>[number]
>(ServiceCatalogClient, ListStackInstancesForProvisionedProductCommand, "PageToken", "NextPageToken", "PageSize", "StackInstances");
