// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListStreamsCommand, ListStreamsCommandInput, ListStreamsCommandOutput } from "../commands/ListStreamsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStreams: (
  config: IoTPaginationConfiguration,
  input: ListStreamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStreamsCommandOutput, NonNullable<ListStreamsCommandOutput["streams"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListStreamsCommandInput,
  ListStreamsCommandOutput,
  NonNullable<ListStreamsCommandOutput["streams"]>[number]
>(IoTClient, ListStreamsCommand, "nextToken", "nextToken", "maxResults", "streams");
