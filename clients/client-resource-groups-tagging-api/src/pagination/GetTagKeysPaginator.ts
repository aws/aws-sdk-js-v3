// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetTagKeysCommand, GetTagKeysCommandInput, GetTagKeysCommandOutput } from "../commands/GetTagKeysCommand";
import { ResourceGroupsTaggingAPIClient } from "../ResourceGroupsTaggingAPIClient";
import type { ResourceGroupsTaggingAPIPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTagKeys: (
  config: ResourceGroupsTaggingAPIPaginationConfiguration,
  input: GetTagKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTagKeysCommandOutput, NonNullable<GetTagKeysCommandOutput["TagKeys"]>[number]> = createPaginator<
  ResourceGroupsTaggingAPIPaginationConfiguration,
  GetTagKeysCommandInput,
  GetTagKeysCommandOutput,
  NonNullable<GetTagKeysCommandOutput["TagKeys"]>[number]
>(ResourceGroupsTaggingAPIClient, GetTagKeysCommand, "PaginationToken", "PaginationToken", "", "TagKeys");
