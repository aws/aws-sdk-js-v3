// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetExecutionHistoryCommand,
  GetExecutionHistoryCommandInput,
  GetExecutionHistoryCommandOutput,
} from "../commands/GetExecutionHistoryCommand";
import { SFNClient } from "../SFNClient";
import type { SFNPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetExecutionHistory: (
  config: SFNPaginationConfiguration,
  input: GetExecutionHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetExecutionHistoryCommandOutput, NonNullable<GetExecutionHistoryCommandOutput["events"]>[number]> = createPaginator<
  SFNPaginationConfiguration,
  GetExecutionHistoryCommandInput,
  GetExecutionHistoryCommandOutput,
  NonNullable<GetExecutionHistoryCommandOutput["events"]>[number]
>(SFNClient, GetExecutionHistoryCommand, "nextToken", "nextToken", "maxResults", "events");
