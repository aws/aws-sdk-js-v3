// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDetectMitigationActionsTasksCommand,
  ListDetectMitigationActionsTasksCommandInput,
  ListDetectMitigationActionsTasksCommandOutput,
} from "../commands/ListDetectMitigationActionsTasksCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDetectMitigationActionsTasks: (
  config: IoTPaginationConfiguration,
  input: ListDetectMitigationActionsTasksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDetectMitigationActionsTasksCommandOutput, NonNullable<ListDetectMitigationActionsTasksCommandOutput["tasks"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListDetectMitigationActionsTasksCommandInput,
  ListDetectMitigationActionsTasksCommandOutput,
  NonNullable<ListDetectMitigationActionsTasksCommandOutput["tasks"]>[number]
>(IoTClient, ListDetectMitigationActionsTasksCommand, "nextToken", "nextToken", "maxResults", "tasks");
