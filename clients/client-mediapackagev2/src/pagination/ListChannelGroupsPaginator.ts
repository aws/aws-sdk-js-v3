// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChannelGroupsCommand,
  ListChannelGroupsCommandInput,
  ListChannelGroupsCommandOutput,
} from "../commands/ListChannelGroupsCommand";
import { MediaPackageV2Client } from "../MediaPackageV2Client";
import type { MediaPackageV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChannelGroups: (
  config: MediaPackageV2PaginationConfiguration,
  input: ListChannelGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChannelGroupsCommandOutput, NonNullable<ListChannelGroupsCommandOutput["Items"]>[number]> = createPaginator<
  MediaPackageV2PaginationConfiguration,
  ListChannelGroupsCommandInput,
  ListChannelGroupsCommandOutput,
  NonNullable<ListChannelGroupsCommandOutput["Items"]>[number]
>(MediaPackageV2Client, ListChannelGroupsCommand, "NextToken", "NextToken", "MaxResults", "Items");
