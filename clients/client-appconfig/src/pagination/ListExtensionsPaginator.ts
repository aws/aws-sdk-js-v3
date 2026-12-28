// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppConfigClient } from "../AppConfigClient";
import {
  ListExtensionsCommand,
  ListExtensionsCommandInput,
  ListExtensionsCommandOutput,
} from "../commands/ListExtensionsCommand";
import type { AppConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExtensions: (
  config: AppConfigPaginationConfiguration,
  input: ListExtensionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExtensionsCommandOutput, NonNullable<ListExtensionsCommandOutput["Items"]>[number]> = createPaginator<
  AppConfigPaginationConfiguration,
  ListExtensionsCommandInput,
  ListExtensionsCommandOutput,
  NonNullable<ListExtensionsCommandOutput["Items"]>[number]
>(AppConfigClient, ListExtensionsCommand, "NextToken", "NextToken", "MaxResults", "Items");
