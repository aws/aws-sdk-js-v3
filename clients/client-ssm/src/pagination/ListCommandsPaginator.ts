// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCommandsCommand,
  ListCommandsCommandInput,
  ListCommandsCommandOutput,
} from "../commands/ListCommandsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCommands: (
  config: SSMPaginationConfiguration,
  input: ListCommandsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCommandsCommandOutput, NonNullable<ListCommandsCommandOutput["Commands"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListCommandsCommandInput,
  ListCommandsCommandOutput,
  NonNullable<ListCommandsCommandOutput["Commands"]>[number]
>(SSMClient, ListCommandsCommand, "NextToken", "NextToken", "MaxResults", "Commands");
