// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMultiplexProgramsCommand,
  ListMultiplexProgramsCommandInput,
  ListMultiplexProgramsCommandOutput,
} from "../commands/ListMultiplexProgramsCommand";
import { MediaLiveClient } from "../MediaLiveClient";
import type { MediaLivePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMultiplexPrograms: (
  config: MediaLivePaginationConfiguration,
  input: ListMultiplexProgramsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMultiplexProgramsCommandOutput, NonNullable<ListMultiplexProgramsCommandOutput["MultiplexPrograms"]>[number]> = createPaginator<
  MediaLivePaginationConfiguration,
  ListMultiplexProgramsCommandInput,
  ListMultiplexProgramsCommandOutput,
  NonNullable<ListMultiplexProgramsCommandOutput["MultiplexPrograms"]>[number]
>(MediaLiveClient, ListMultiplexProgramsCommand, "NextToken", "NextToken", "MaxResults", "MultiplexPrograms");
