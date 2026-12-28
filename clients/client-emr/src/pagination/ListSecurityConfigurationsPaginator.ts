// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityConfigurationsCommand,
  ListSecurityConfigurationsCommandInput,
  ListSecurityConfigurationsCommandOutput,
} from "../commands/ListSecurityConfigurationsCommand";
import { EMRClient } from "../EMRClient";
import type { EMRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityConfigurations: (
  config: EMRPaginationConfiguration,
  input: ListSecurityConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityConfigurationsCommandOutput, NonNullable<ListSecurityConfigurationsCommandOutput["SecurityConfigurations"]>[number]> = createPaginator<
  EMRPaginationConfiguration,
  ListSecurityConfigurationsCommandInput,
  ListSecurityConfigurationsCommandOutput,
  NonNullable<ListSecurityConfigurationsCommandOutput["SecurityConfigurations"]>[number]
>(EMRClient, ListSecurityConfigurationsCommand, "Marker", "Marker", "", "SecurityConfigurations");
