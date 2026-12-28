// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListComputeCommand, ListComputeCommandInput, ListComputeCommandOutput } from "../commands/ListComputeCommand";
import { GameLiftClient } from "../GameLiftClient";
import type { GameLiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCompute: (
  config: GameLiftPaginationConfiguration,
  input: ListComputeCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComputeCommandOutput, NonNullable<ListComputeCommandOutput["ComputeList"]>[number]> = createPaginator<
  GameLiftPaginationConfiguration,
  ListComputeCommandInput,
  ListComputeCommandOutput,
  NonNullable<ListComputeCommandOutput["ComputeList"]>[number]
>(GameLiftClient, ListComputeCommand, "NextToken", "NextToken", "Limit", "ComputeList");
