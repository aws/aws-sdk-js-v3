// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListGatewaysCommand,
  ListGatewaysCommandInput,
  ListGatewaysCommandOutput,
} from "../commands/ListGatewaysCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGateways: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewaysCommandOutput, NonNullable<ListGatewaysCommandOutput["items"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListGatewaysCommandInput,
  ListGatewaysCommandOutput,
  NonNullable<ListGatewaysCommandOutput["items"]>[number]
>(BedrockAgentCoreControlClient, ListGatewaysCommand, "nextToken", "nextToken", "maxResults", "items");
