// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityProfileFlowModulesCommand,
  ListSecurityProfileFlowModulesCommandInput,
  ListSecurityProfileFlowModulesCommandOutput,
} from "../commands/ListSecurityProfileFlowModulesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityProfileFlowModules: (
  config: ConnectPaginationConfiguration,
  input: ListSecurityProfileFlowModulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityProfileFlowModulesCommandOutput, NonNullable<ListSecurityProfileFlowModulesCommandOutput["AllowedFlowModules"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListSecurityProfileFlowModulesCommandInput,
  ListSecurityProfileFlowModulesCommandOutput,
  NonNullable<ListSecurityProfileFlowModulesCommandOutput["AllowedFlowModules"]>[number]
>(ConnectClient, ListSecurityProfileFlowModulesCommand, "NextToken", "NextToken", "MaxResults", "AllowedFlowModules");
