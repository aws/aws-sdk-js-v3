// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrackersCommand,
  ListTrackersCommandInput,
  ListTrackersCommandOutput,
} from "../commands/ListTrackersCommand";
import { LocationClient } from "../LocationClient";
import type { LocationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrackers: (
  config: LocationPaginationConfiguration,
  input: ListTrackersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrackersCommandOutput, NonNullable<ListTrackersCommandOutput["Entries"]>[number]> = createPaginator<
  LocationPaginationConfiguration,
  ListTrackersCommandInput,
  ListTrackersCommandOutput,
  NonNullable<ListTrackersCommandOutput["Entries"]>[number]
>(LocationClient, ListTrackersCommand, "NextToken", "NextToken", "MaxResults", "Entries");
