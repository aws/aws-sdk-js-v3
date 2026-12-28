// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentClient } from "../BedrockAgentClient";
import {
  ListVpcConfigurationsCommand,
  ListVpcConfigurationsCommandInput,
  ListVpcConfigurationsCommandOutput,
} from "../commands/ListVpcConfigurationsCommand";
import type { BedrockAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVpcConfigurations: (
  config: BedrockAgentPaginationConfiguration,
  input: ListVpcConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVpcConfigurationsCommandOutput, NonNullable<ListVpcConfigurationsCommandOutput["items"]>[number]> = createPaginator<
  BedrockAgentPaginationConfiguration,
  ListVpcConfigurationsCommandInput,
  ListVpcConfigurationsCommandOutput,
  NonNullable<ListVpcConfigurationsCommandOutput["items"]>[number]
>(BedrockAgentClient, ListVpcConfigurationsCommand, "nextToken", "nextToken", "maxResults", "items");
