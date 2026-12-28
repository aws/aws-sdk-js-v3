// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMitigationActionsCommand,
  ListMitigationActionsCommandInput,
  ListMitigationActionsCommandOutput,
} from "../commands/ListMitigationActionsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMitigationActions: (
  config: IoTPaginationConfiguration,
  input: ListMitigationActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMitigationActionsCommandOutput, NonNullable<ListMitigationActionsCommandOutput["actionIdentifiers"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListMitigationActionsCommandInput,
  ListMitigationActionsCommandOutput,
  NonNullable<ListMitigationActionsCommandOutput["actionIdentifiers"]>[number]
>(IoTClient, ListMitigationActionsCommand, "nextToken", "nextToken", "maxResults", "actionIdentifiers");
