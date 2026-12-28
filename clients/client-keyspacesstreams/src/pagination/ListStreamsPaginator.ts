// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListStreamsCommand, ListStreamsCommandInput, ListStreamsCommandOutput } from "../commands/ListStreamsCommand";
import { KeyspacesStreamsClient } from "../KeyspacesStreamsClient";
import type { KeyspacesStreamsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStreams: (
  config: KeyspacesStreamsPaginationConfiguration,
  input: ListStreamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStreamsCommandOutput, NonNullable<ListStreamsCommandOutput["streams"]>[number]> = createPaginator<
  KeyspacesStreamsPaginationConfiguration,
  ListStreamsCommandInput,
  ListStreamsCommandOutput,
  NonNullable<ListStreamsCommandOutput["streams"]>[number]
>(KeyspacesStreamsClient, ListStreamsCommand, "nextToken", "nextToken", "maxResults", "streams");
