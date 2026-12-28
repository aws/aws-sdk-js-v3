// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTracksCommand, ListTracksCommandInput, ListTracksCommandOutput } from "../commands/ListTracksCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTracks: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListTracksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTracksCommandOutput, NonNullable<ListTracksCommandOutput["tracks"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListTracksCommandInput,
  ListTracksCommandOutput,
  NonNullable<ListTracksCommandOutput["tracks"]>[number]
>(RedshiftServerlessClient, ListTracksCommand, "nextToken", "nextToken", "maxResults", "tracks");
