// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { GetStreamCommand, GetStreamCommandInput, GetStreamCommandOutput } from "../commands/GetStreamCommand";
import { KeyspacesStreamsClient } from "../KeyspacesStreamsClient";
import type { KeyspacesStreamsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetStream: (
  config: KeyspacesStreamsPaginationConfiguration,
  input: GetStreamCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetStreamCommandOutput, NonNullable<GetStreamCommandOutput["shards"]>[number]> = createPaginator<
  KeyspacesStreamsPaginationConfiguration,
  GetStreamCommandInput,
  GetStreamCommandOutput,
  NonNullable<GetStreamCommandOutput["shards"]>[number]
>(KeyspacesStreamsClient, GetStreamCommand, "nextToken", "nextToken", "maxResults", "shards");
