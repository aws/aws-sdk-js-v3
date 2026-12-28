// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRegionsCommand, ListRegionsCommandInput, ListRegionsCommandOutput } from "../commands/ListRegionsCommand";
import { WorkspacesInstancesClient } from "../WorkspacesInstancesClient";
import type { WorkspacesInstancesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegions: (
  config: WorkspacesInstancesPaginationConfiguration,
  input: ListRegionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegionsCommandOutput, NonNullable<ListRegionsCommandOutput["Regions"]>[number]> = createPaginator<
  WorkspacesInstancesPaginationConfiguration,
  ListRegionsCommandInput,
  ListRegionsCommandOutput,
  NonNullable<ListRegionsCommandOutput["Regions"]>[number]
>(WorkspacesInstancesClient, ListRegionsCommand, "NextToken", "NextToken", "MaxResults", "Regions");
