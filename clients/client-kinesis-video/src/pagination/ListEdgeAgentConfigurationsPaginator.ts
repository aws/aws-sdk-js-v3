// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEdgeAgentConfigurationsCommand,
  ListEdgeAgentConfigurationsCommandInput,
  ListEdgeAgentConfigurationsCommandOutput,
} from "../commands/ListEdgeAgentConfigurationsCommand";
import { KinesisVideoClient } from "../KinesisVideoClient";
import type { KinesisVideoPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEdgeAgentConfigurations: (
  config: KinesisVideoPaginationConfiguration,
  input: ListEdgeAgentConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEdgeAgentConfigurationsCommandOutput, NonNullable<ListEdgeAgentConfigurationsCommandOutput["EdgeConfigs"]>[number]> = createPaginator<
  KinesisVideoPaginationConfiguration,
  ListEdgeAgentConfigurationsCommandInput,
  ListEdgeAgentConfigurationsCommandOutput,
  NonNullable<ListEdgeAgentConfigurationsCommandOutput["EdgeConfigs"]>[number]
>(KinesisVideoClient, ListEdgeAgentConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "EdgeConfigs");
