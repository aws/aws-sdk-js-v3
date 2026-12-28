// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetResourceExplorerSetupCommand,
  GetResourceExplorerSetupCommandInput,
  GetResourceExplorerSetupCommandOutput,
} from "../commands/GetResourceExplorerSetupCommand";
import { ResourceExplorer2Client } from "../ResourceExplorer2Client";
import type { ResourceExplorer2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetResourceExplorerSetup: (
  config: ResourceExplorer2PaginationConfiguration,
  input: GetResourceExplorerSetupCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetResourceExplorerSetupCommandOutput, NonNullable<GetResourceExplorerSetupCommandOutput["Regions"]>[number]> = createPaginator<
  ResourceExplorer2PaginationConfiguration,
  GetResourceExplorerSetupCommandInput,
  GetResourceExplorerSetupCommandOutput,
  NonNullable<GetResourceExplorerSetupCommandOutput["Regions"]>[number]
>(ResourceExplorer2Client, GetResourceExplorerSetupCommand, "NextToken", "NextToken", "MaxResults", "Regions");
