// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListRegistriesCommand,
  ListRegistriesCommandInput,
  ListRegistriesCommandOutput,
} from "../commands/ListRegistriesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegistries: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListRegistriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegistriesCommandOutput, NonNullable<ListRegistriesCommandOutput["registries"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListRegistriesCommandInput,
  ListRegistriesCommandOutput,
  NonNullable<ListRegistriesCommandOutput["registries"]>[number]
>(BedrockAgentCoreControlClient, ListRegistriesCommand, "nextToken", "nextToken", "maxResults", "registries");
