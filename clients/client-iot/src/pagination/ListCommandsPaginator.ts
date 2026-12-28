// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCommandsCommand,
  ListCommandsCommandInput,
  ListCommandsCommandOutput,
} from "../commands/ListCommandsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCommands: (
  config: IoTPaginationConfiguration,
  input: ListCommandsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCommandsCommandOutput, NonNullable<ListCommandsCommandOutput["commands"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListCommandsCommandInput,
  ListCommandsCommandOutput,
  NonNullable<ListCommandsCommandOutput["commands"]>[number]
>(IoTClient, ListCommandsCommand, "nextToken", "nextToken", "maxResults", "commands");
