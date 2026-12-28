// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFlowsCommand, ListFlowsCommandInput, ListFlowsCommandOutput } from "../commands/ListFlowsCommand";
import { MediaConnectClient } from "../MediaConnectClient";
import type { MediaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlows: (
  config: MediaConnectPaginationConfiguration,
  input: ListFlowsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlowsCommandOutput, NonNullable<ListFlowsCommandOutput["Flows"]>[number]> = createPaginator<
  MediaConnectPaginationConfiguration,
  ListFlowsCommandInput,
  ListFlowsCommandOutput,
  NonNullable<ListFlowsCommandOutput["Flows"]>[number]
>(MediaConnectClient, ListFlowsCommand, "NextToken", "NextToken", "MaxResults", "Flows");
