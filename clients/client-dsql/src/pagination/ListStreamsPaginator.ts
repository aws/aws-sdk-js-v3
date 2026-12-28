// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListStreamsCommand, ListStreamsCommandInput, ListStreamsCommandOutput } from "../commands/ListStreamsCommand";
import { DSQLClient } from "../DSQLClient";
import type { DSQLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStreams: (
  config: DSQLPaginationConfiguration,
  input: ListStreamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStreamsCommandOutput, NonNullable<ListStreamsCommandOutput["streams"]>[number]> = createPaginator<
  DSQLPaginationConfiguration,
  ListStreamsCommandInput,
  ListStreamsCommandOutput,
  NonNullable<ListStreamsCommandOutput["streams"]>[number]
>(DSQLClient, ListStreamsCommand, "nextToken", "nextToken", "maxResults", "streams");
