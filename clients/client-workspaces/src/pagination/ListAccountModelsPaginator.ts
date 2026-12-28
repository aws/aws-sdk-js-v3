// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountModelsCommand,
  ListAccountModelsCommandInput,
  ListAccountModelsCommandOutput,
} from "../commands/ListAccountModelsCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountModels: (
  config: WorkSpacesPaginationConfiguration,
  input: ListAccountModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountModelsCommandOutput, NonNullable<ListAccountModelsCommandOutput["Models"]>[number]> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListAccountModelsCommandInput,
  ListAccountModelsCommandOutput,
  NonNullable<ListAccountModelsCommandOutput["Models"]>[number]
>(WorkSpacesClient, ListAccountModelsCommand, "NextToken", "NextToken", "MaxResults", "Models");
