// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChannelsCommand,
  ListChannelsCommandInput,
  ListChannelsCommandOutput,
} from "../commands/ListChannelsCommand";
import { MediaPackageClient } from "../MediaPackageClient";
import type { MediaPackagePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChannels: (
  config: MediaPackagePaginationConfiguration,
  input: ListChannelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChannelsCommandOutput, NonNullable<ListChannelsCommandOutput["Channels"]>[number]> = createPaginator<
  MediaPackagePaginationConfiguration,
  ListChannelsCommandInput,
  ListChannelsCommandOutput,
  NonNullable<ListChannelsCommandOutput["Channels"]>[number]
>(MediaPackageClient, ListChannelsCommand, "NextToken", "NextToken", "MaxResults", "Channels");
