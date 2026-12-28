// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCrossAccountResourcesCommand,
  ListCrossAccountResourcesCommandInput,
  ListCrossAccountResourcesCommandOutput,
} from "../commands/ListCrossAccountResourcesCommand";
import { GlobalAcceleratorClient } from "../GlobalAcceleratorClient";
import type { GlobalAcceleratorPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCrossAccountResources: (
  config: GlobalAcceleratorPaginationConfiguration,
  input: ListCrossAccountResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCrossAccountResourcesCommandOutput, NonNullable<ListCrossAccountResourcesCommandOutput["CrossAccountResources"]>[number]> = createPaginator<
  GlobalAcceleratorPaginationConfiguration,
  ListCrossAccountResourcesCommandInput,
  ListCrossAccountResourcesCommandOutput,
  NonNullable<ListCrossAccountResourcesCommandOutput["CrossAccountResources"]>[number]
>(GlobalAcceleratorClient, ListCrossAccountResourcesCommand, "NextToken", "NextToken", "MaxResults", "CrossAccountResources");
