// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRouterOutputsCommand,
  ListRouterOutputsCommandInput,
  ListRouterOutputsCommandOutput,
} from "../commands/ListRouterOutputsCommand";
import { MediaConnectClient } from "../MediaConnectClient";
import type { MediaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRouterOutputs: (
  config: MediaConnectPaginationConfiguration,
  input: ListRouterOutputsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRouterOutputsCommandOutput, NonNullable<ListRouterOutputsCommandOutput["RouterOutputs"]>[number]> = createPaginator<
  MediaConnectPaginationConfiguration,
  ListRouterOutputsCommandInput,
  ListRouterOutputsCommandOutput,
  NonNullable<ListRouterOutputsCommandOutput["RouterOutputs"]>[number]
>(MediaConnectClient, ListRouterOutputsCommand, "NextToken", "NextToken", "MaxResults", "RouterOutputs");
