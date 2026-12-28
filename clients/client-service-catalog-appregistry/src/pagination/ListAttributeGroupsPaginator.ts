// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttributeGroupsCommand,
  ListAttributeGroupsCommandInput,
  ListAttributeGroupsCommandOutput,
} from "../commands/ListAttributeGroupsCommand";
import { ServiceCatalogAppRegistryClient } from "../ServiceCatalogAppRegistryClient";
import type { ServiceCatalogAppRegistryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttributeGroups: (
  config: ServiceCatalogAppRegistryPaginationConfiguration,
  input: ListAttributeGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttributeGroupsCommandOutput, NonNullable<ListAttributeGroupsCommandOutput["attributeGroups"]>[number]> = createPaginator<
  ServiceCatalogAppRegistryPaginationConfiguration,
  ListAttributeGroupsCommandInput,
  ListAttributeGroupsCommandOutput,
  NonNullable<ListAttributeGroupsCommandOutput["attributeGroups"]>[number]
>(ServiceCatalogAppRegistryClient, ListAttributeGroupsCommand, "nextToken", "nextToken", "maxResults", "attributeGroups");
