// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListStreamsCommand, ListStreamsCommandInput, ListStreamsCommandOutput } from "../commands/ListStreamsCommand";
import { KinesisVideoClient } from "../KinesisVideoClient";
import type { KinesisVideoPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStreams: (
  config: KinesisVideoPaginationConfiguration,
  input: ListStreamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStreamsCommandOutput, NonNullable<ListStreamsCommandOutput["StreamInfoList"]>[number]> = createPaginator<
  KinesisVideoPaginationConfiguration,
  ListStreamsCommandInput,
  ListStreamsCommandOutput,
  NonNullable<ListStreamsCommandOutput["StreamInfoList"]>[number]
>(KinesisVideoClient, ListStreamsCommand, "NextToken", "NextToken", "MaxResults", "StreamInfoList");
