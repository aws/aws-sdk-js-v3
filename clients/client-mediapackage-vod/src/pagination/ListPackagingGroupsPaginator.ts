// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPackagingGroupsCommand,
  ListPackagingGroupsCommandInput,
  ListPackagingGroupsCommandOutput,
} from "../commands/ListPackagingGroupsCommand";
import { MediaPackageVodClient } from "../MediaPackageVodClient";
import type { MediaPackageVodPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPackagingGroups: (
  config: MediaPackageVodPaginationConfiguration,
  input: ListPackagingGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPackagingGroupsCommandOutput, NonNullable<ListPackagingGroupsCommandOutput["PackagingGroups"]>[number]> = createPaginator<
  MediaPackageVodPaginationConfiguration,
  ListPackagingGroupsCommandInput,
  ListPackagingGroupsCommandOutput,
  NonNullable<ListPackagingGroupsCommandOutput["PackagingGroups"]>[number]
>(MediaPackageVodClient, ListPackagingGroupsCommand, "NextToken", "NextToken", "MaxResults", "PackagingGroups");
