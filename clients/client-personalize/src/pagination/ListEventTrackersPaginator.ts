// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEventTrackersCommand,
  ListEventTrackersCommandInput,
  ListEventTrackersCommandOutput,
} from "../commands/ListEventTrackersCommand";
import { PersonalizeClient } from "../PersonalizeClient";
import type { PersonalizePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventTrackers: (
  config: PersonalizePaginationConfiguration,
  input: ListEventTrackersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventTrackersCommandOutput, NonNullable<ListEventTrackersCommandOutput["eventTrackers"]>[number]> = createPaginator<
  PersonalizePaginationConfiguration,
  ListEventTrackersCommandInput,
  ListEventTrackersCommandOutput,
  NonNullable<ListEventTrackersCommandOutput["eventTrackers"]>[number]
>(PersonalizeClient, ListEventTrackersCommand, "nextToken", "nextToken", "maxResults", "eventTrackers");
