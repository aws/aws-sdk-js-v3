// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDetectMitigationActionsExecutionsCommand,
  ListDetectMitigationActionsExecutionsCommandInput,
  ListDetectMitigationActionsExecutionsCommandOutput,
} from "../commands/ListDetectMitigationActionsExecutionsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDetectMitigationActionsExecutions: (
  config: IoTPaginationConfiguration,
  input: ListDetectMitigationActionsExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDetectMitigationActionsExecutionsCommandOutput, NonNullable<ListDetectMitigationActionsExecutionsCommandOutput["actionsExecutions"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListDetectMitigationActionsExecutionsCommandInput,
  ListDetectMitigationActionsExecutionsCommandOutput,
  NonNullable<ListDetectMitigationActionsExecutionsCommandOutput["actionsExecutions"]>[number]
>(IoTClient, ListDetectMitigationActionsExecutionsCommand, "nextToken", "nextToken", "maxResults", "actionsExecutions");
