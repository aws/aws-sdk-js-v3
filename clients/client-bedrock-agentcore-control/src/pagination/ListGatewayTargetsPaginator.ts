// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListGatewayTargetsCommand,
  ListGatewayTargetsCommandInput,
  ListGatewayTargetsCommandOutput,
} from "../commands/ListGatewayTargetsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGatewayTargets: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListGatewayTargetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewayTargetsCommandOutput, NonNullable<ListGatewayTargetsCommandOutput["items"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListGatewayTargetsCommandInput,
  ListGatewayTargetsCommandOutput,
  NonNullable<ListGatewayTargetsCommandOutput["items"]>[number]
>(BedrockAgentCoreControlClient, ListGatewayTargetsCommand, "nextToken", "nextToken", "maxResults", "items");
