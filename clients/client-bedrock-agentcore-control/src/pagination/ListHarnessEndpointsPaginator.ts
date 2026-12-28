// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListHarnessEndpointsCommand,
  ListHarnessEndpointsCommandInput,
  ListHarnessEndpointsCommandOutput,
} from "../commands/ListHarnessEndpointsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHarnessEndpoints: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListHarnessEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHarnessEndpointsCommandOutput, NonNullable<ListHarnessEndpointsCommandOutput["endpoints"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListHarnessEndpointsCommandInput,
  ListHarnessEndpointsCommandOutput,
  NonNullable<ListHarnessEndpointsCommandOutput["endpoints"]>[number]
>(BedrockAgentCoreControlClient, ListHarnessEndpointsCommand, "nextToken", "nextToken", "maxResults", "endpoints");
