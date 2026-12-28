// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssociatedAttributeGroupsCommand,
  ListAssociatedAttributeGroupsCommandInput,
  ListAssociatedAttributeGroupsCommandOutput,
} from "../commands/ListAssociatedAttributeGroupsCommand";
import { ServiceCatalogAppRegistryClient } from "../ServiceCatalogAppRegistryClient";
import type { ServiceCatalogAppRegistryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociatedAttributeGroups: (
  config: ServiceCatalogAppRegistryPaginationConfiguration,
  input: ListAssociatedAttributeGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociatedAttributeGroupsCommandOutput, NonNullable<ListAssociatedAttributeGroupsCommandOutput["attributeGroups"]>[number]> = createPaginator<
  ServiceCatalogAppRegistryPaginationConfiguration,
  ListAssociatedAttributeGroupsCommandInput,
  ListAssociatedAttributeGroupsCommandOutput,
  NonNullable<ListAssociatedAttributeGroupsCommandOutput["attributeGroups"]>[number]
>(ServiceCatalogAppRegistryClient, ListAssociatedAttributeGroupsCommand, "nextToken", "nextToken", "maxResults", "attributeGroups");
