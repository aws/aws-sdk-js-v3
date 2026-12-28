// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChannelsCommand,
  ListChannelsCommandInput,
  ListChannelsCommandOutput,
} from "../commands/ListChannelsCommand";
import { MediaPackageV2Client } from "../MediaPackageV2Client";
import type { MediaPackageV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChannels: (
  config: MediaPackageV2PaginationConfiguration,
  input: ListChannelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChannelsCommandOutput, NonNullable<ListChannelsCommandOutput["Items"]>[number]> = createPaginator<
  MediaPackageV2PaginationConfiguration,
  ListChannelsCommandInput,
  ListChannelsCommandOutput,
  NonNullable<ListChannelsCommandOutput["Items"]>[number]
>(MediaPackageV2Client, ListChannelsCommand, "NextToken", "NextToken", "MaxResults", "Items");
