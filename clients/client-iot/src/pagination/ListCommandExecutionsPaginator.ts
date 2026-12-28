// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCommandExecutionsCommand,
  ListCommandExecutionsCommandInput,
  ListCommandExecutionsCommandOutput,
} from "../commands/ListCommandExecutionsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCommandExecutions: (
  config: IoTPaginationConfiguration,
  input: ListCommandExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCommandExecutionsCommandOutput, NonNullable<ListCommandExecutionsCommandOutput["commandExecutions"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListCommandExecutionsCommandInput,
  ListCommandExecutionsCommandOutput,
  NonNullable<ListCommandExecutionsCommandOutput["commandExecutions"]>[number]
>(IoTClient, ListCommandExecutionsCommand, "nextToken", "nextToken", "maxResults", "commandExecutions");
