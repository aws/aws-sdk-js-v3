// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityConfigurationsCommand,
  ListSecurityConfigurationsCommandInput,
  ListSecurityConfigurationsCommandOutput,
} from "../commands/ListSecurityConfigurationsCommand";
import { EMRContainersClient } from "../EMRContainersClient";
import type { EMRContainersPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityConfigurations: (
  config: EMRContainersPaginationConfiguration,
  input: ListSecurityConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityConfigurationsCommandOutput, NonNullable<ListSecurityConfigurationsCommandOutput["securityConfigurations"]>[number]> = createPaginator<
  EMRContainersPaginationConfiguration,
  ListSecurityConfigurationsCommandInput,
  ListSecurityConfigurationsCommandOutput,
  NonNullable<ListSecurityConfigurationsCommandOutput["securityConfigurations"]>[number]
>(EMRContainersClient, ListSecurityConfigurationsCommand, "nextToken", "nextToken", "maxResults", "securityConfigurations");
