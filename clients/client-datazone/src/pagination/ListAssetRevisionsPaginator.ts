// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssetRevisionsCommand,
  ListAssetRevisionsCommandInput,
  ListAssetRevisionsCommandOutput,
} from "../commands/ListAssetRevisionsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssetRevisions: (
  config: DataZonePaginationConfiguration,
  input: ListAssetRevisionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssetRevisionsCommandOutput, NonNullable<ListAssetRevisionsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListAssetRevisionsCommandInput,
  ListAssetRevisionsCommandOutput,
  NonNullable<ListAssetRevisionsCommandOutput["items"]>[number]
>(DataZoneClient, ListAssetRevisionsCommand, "nextToken", "nextToken", "maxResults", "items");
