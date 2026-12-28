// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AgentRegistryControlClient } from "../AgentRegistryControlClient";
import {
  ListRegistriesCommand,
  ListRegistriesCommandInput,
  ListRegistriesCommandOutput,
} from "../commands/ListRegistriesCommand";
import type { AgentRegistryControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegistries: (
  config: AgentRegistryControlPaginationConfiguration,
  input: ListRegistriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegistriesCommandOutput, NonNullable<ListRegistriesCommandOutput["registries"]>[number]> = createPaginator<
  AgentRegistryControlPaginationConfiguration,
  ListRegistriesCommandInput,
  ListRegistriesCommandOutput,
  NonNullable<ListRegistriesCommandOutput["registries"]>[number]
>(AgentRegistryControlClient, ListRegistriesCommand, "nextToken", "nextToken", "maxResults", "registries");
