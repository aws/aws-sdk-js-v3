// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTagValuesCommand,
  GetTagValuesCommandInput,
  GetTagValuesCommandOutput,
} from "../commands/GetTagValuesCommand";
import { ResourceGroupsTaggingAPIClient } from "../ResourceGroupsTaggingAPIClient";
import type { ResourceGroupsTaggingAPIPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTagValues: (
  config: ResourceGroupsTaggingAPIPaginationConfiguration,
  input: GetTagValuesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTagValuesCommandOutput, NonNullable<GetTagValuesCommandOutput["TagValues"]>[number]> = createPaginator<
  ResourceGroupsTaggingAPIPaginationConfiguration,
  GetTagValuesCommandInput,
  GetTagValuesCommandOutput,
  NonNullable<GetTagValuesCommandOutput["TagValues"]>[number]
>(ResourceGroupsTaggingAPIClient, GetTagValuesCommand, "PaginationToken", "PaginationToken", "", "TagValues");
