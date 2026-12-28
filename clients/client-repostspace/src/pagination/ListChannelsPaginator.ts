// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChannelsCommand,
  ListChannelsCommandInput,
  ListChannelsCommandOutput,
} from "../commands/ListChannelsCommand";
import { RepostspaceClient } from "../RepostspaceClient";
import type { RepostspacePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChannels: (
  config: RepostspacePaginationConfiguration,
  input: ListChannelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChannelsCommandOutput, NonNullable<ListChannelsCommandOutput["channels"]>[number]> = createPaginator<
  RepostspacePaginationConfiguration,
  ListChannelsCommandInput,
  ListChannelsCommandOutput,
  NonNullable<ListChannelsCommandOutput["channels"]>[number]
>(RepostspaceClient, ListChannelsCommand, "nextToken", "nextToken", "maxResults", "channels");
