// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityProfileAIAgentsCommand,
  ListSecurityProfileAIAgentsCommandInput,
  ListSecurityProfileAIAgentsCommandOutput,
} from "../commands/ListSecurityProfileAIAgentsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityProfileAIAgents: (
  config: ConnectPaginationConfiguration,
  input: ListSecurityProfileAIAgentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityProfileAIAgentsCommandOutput, NonNullable<ListSecurityProfileAIAgentsCommandOutput["AllowedAIAgents"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListSecurityProfileAIAgentsCommandInput,
  ListSecurityProfileAIAgentsCommandOutput,
  NonNullable<ListSecurityProfileAIAgentsCommandOutput["AllowedAIAgents"]>[number]
>(ConnectClient, ListSecurityProfileAIAgentsCommand, "NextToken", "NextToken", "MaxResults", "AllowedAIAgents");
