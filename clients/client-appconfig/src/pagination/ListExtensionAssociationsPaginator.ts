// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppConfigClient } from "../AppConfigClient";
import {
  ListExtensionAssociationsCommand,
  ListExtensionAssociationsCommandInput,
  ListExtensionAssociationsCommandOutput,
} from "../commands/ListExtensionAssociationsCommand";
import type { AppConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExtensionAssociations: (
  config: AppConfigPaginationConfiguration,
  input: ListExtensionAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExtensionAssociationsCommandOutput, NonNullable<ListExtensionAssociationsCommandOutput["Items"]>[number]> = createPaginator<
  AppConfigPaginationConfiguration,
  ListExtensionAssociationsCommandInput,
  ListExtensionAssociationsCommandOutput,
  NonNullable<ListExtensionAssociationsCommandOutput["Items"]>[number]
>(AppConfigClient, ListExtensionAssociationsCommand, "NextToken", "NextToken", "MaxResults", "Items");
