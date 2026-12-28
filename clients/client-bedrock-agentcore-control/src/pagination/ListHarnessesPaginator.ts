// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListHarnessesCommand,
  ListHarnessesCommandInput,
  ListHarnessesCommandOutput,
} from "../commands/ListHarnessesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHarnesses: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListHarnessesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHarnessesCommandOutput, NonNullable<ListHarnessesCommandOutput["harnesses"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListHarnessesCommandInput,
  ListHarnessesCommandOutput,
  NonNullable<ListHarnessesCommandOutput["harnesses"]>[number]
>(BedrockAgentCoreControlClient, ListHarnessesCommand, "nextToken", "nextToken", "maxResults", "harnesses");
