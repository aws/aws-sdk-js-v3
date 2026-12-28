// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataProductRevisionsCommand,
  ListDataProductRevisionsCommandInput,
  ListDataProductRevisionsCommandOutput,
} from "../commands/ListDataProductRevisionsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataProductRevisions: (
  config: DataZonePaginationConfiguration,
  input: ListDataProductRevisionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataProductRevisionsCommandOutput, NonNullable<ListDataProductRevisionsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListDataProductRevisionsCommandInput,
  ListDataProductRevisionsCommandOutput,
  NonNullable<ListDataProductRevisionsCommandOutput["items"]>[number]
>(DataZoneClient, ListDataProductRevisionsCommand, "nextToken", "nextToken", "maxResults", "items");
