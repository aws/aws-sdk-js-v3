// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListIndicesCommand, ListIndicesCommandInput, ListIndicesCommandOutput } from "../commands/ListIndicesCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIndices: (
  config: QBusinessPaginationConfiguration,
  input: ListIndicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIndicesCommandOutput, NonNullable<ListIndicesCommandOutput["indices"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListIndicesCommandInput,
  ListIndicesCommandOutput,
  NonNullable<ListIndicesCommandOutput["indices"]>[number]
>(QBusinessClient, ListIndicesCommand, "nextToken", "nextToken", "maxResults", "indices");
