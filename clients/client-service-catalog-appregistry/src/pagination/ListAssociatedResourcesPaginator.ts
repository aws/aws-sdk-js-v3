// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssociatedResourcesCommand,
  ListAssociatedResourcesCommandInput,
  ListAssociatedResourcesCommandOutput,
} from "../commands/ListAssociatedResourcesCommand";
import { ServiceCatalogAppRegistryClient } from "../ServiceCatalogAppRegistryClient";
import type { ServiceCatalogAppRegistryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociatedResources: (
  config: ServiceCatalogAppRegistryPaginationConfiguration,
  input: ListAssociatedResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociatedResourcesCommandOutput, NonNullable<ListAssociatedResourcesCommandOutput["resources"]>[number]> = createPaginator<
  ServiceCatalogAppRegistryPaginationConfiguration,
  ListAssociatedResourcesCommandInput,
  ListAssociatedResourcesCommandOutput,
  NonNullable<ListAssociatedResourcesCommandOutput["resources"]>[number]
>(ServiceCatalogAppRegistryClient, ListAssociatedResourcesCommand, "nextToken", "nextToken", "maxResults", "resources");
