// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAttributeGroupsForApplicationCommand,
  ListAttributeGroupsForApplicationCommandInput,
  ListAttributeGroupsForApplicationCommandOutput,
} from "../commands/ListAttributeGroupsForApplicationCommand";
import { ServiceCatalogAppRegistryClient } from "../ServiceCatalogAppRegistryClient";
import type { ServiceCatalogAppRegistryPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAttributeGroupsForApplication: (
  config: ServiceCatalogAppRegistryPaginationConfiguration,
  input: ListAttributeGroupsForApplicationCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAttributeGroupsForApplicationCommandOutput, NonNullable<ListAttributeGroupsForApplicationCommandOutput["attributeGroupsDetails"]>[number]> = createPaginator<
  ServiceCatalogAppRegistryPaginationConfiguration,
  ListAttributeGroupsForApplicationCommandInput,
  ListAttributeGroupsForApplicationCommandOutput,
  NonNullable<ListAttributeGroupsForApplicationCommandOutput["attributeGroupsDetails"]>[number]
>(ServiceCatalogAppRegistryClient, ListAttributeGroupsForApplicationCommand, "nextToken", "nextToken", "maxResults", "attributeGroupsDetails");
