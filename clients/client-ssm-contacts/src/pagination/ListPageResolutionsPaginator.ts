// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPageResolutionsCommand,
  ListPageResolutionsCommandInput,
  ListPageResolutionsCommandOutput,
} from "../commands/ListPageResolutionsCommand";
import { SSMContactsClient } from "../SSMContactsClient";
import type { SSMContactsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPageResolutions: (
  config: SSMContactsPaginationConfiguration,
  input: ListPageResolutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPageResolutionsCommandOutput, NonNullable<ListPageResolutionsCommandOutput["PageResolutions"]>[number]> = createPaginator<
  SSMContactsPaginationConfiguration,
  ListPageResolutionsCommandInput,
  ListPageResolutionsCommandOutput,
  NonNullable<ListPageResolutionsCommandOutput["PageResolutions"]>[number]
>(SSMContactsClient, ListPageResolutionsCommand, "NextToken", "NextToken", "", "PageResolutions");
