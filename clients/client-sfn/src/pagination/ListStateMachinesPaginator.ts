// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStateMachinesCommand,
  ListStateMachinesCommandInput,
  ListStateMachinesCommandOutput,
} from "../commands/ListStateMachinesCommand";
import { SFNClient } from "../SFNClient";
import type { SFNPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStateMachines: (
  config: SFNPaginationConfiguration,
  input: ListStateMachinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStateMachinesCommandOutput, NonNullable<ListStateMachinesCommandOutput["stateMachines"]>[number]> = createPaginator<
  SFNPaginationConfiguration,
  ListStateMachinesCommandInput,
  ListStateMachinesCommandOutput,
  NonNullable<ListStateMachinesCommandOutput["stateMachines"]>[number]
>(SFNClient, ListStateMachinesCommand, "nextToken", "nextToken", "maxResults", "stateMachines");
