// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetSecurityConfigurationsCommand,
  GetSecurityConfigurationsCommandInput,
  GetSecurityConfigurationsCommandOutput,
} from "../commands/GetSecurityConfigurationsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSecurityConfigurations: (
  config: GluePaginationConfiguration,
  input: GetSecurityConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSecurityConfigurationsCommandOutput, NonNullable<GetSecurityConfigurationsCommandOutput["SecurityConfigurations"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  GetSecurityConfigurationsCommandInput,
  GetSecurityConfigurationsCommandOutput,
  NonNullable<GetSecurityConfigurationsCommandOutput["SecurityConfigurations"]>[number]
>(GlueClient, GetSecurityConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "SecurityConfigurations");
