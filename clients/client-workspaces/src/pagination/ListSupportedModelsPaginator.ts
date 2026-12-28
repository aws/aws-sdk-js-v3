// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSupportedModelsCommand,
  ListSupportedModelsCommandInput,
  ListSupportedModelsCommandOutput,
} from "../commands/ListSupportedModelsCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSupportedModels: (
  config: WorkSpacesPaginationConfiguration,
  input: ListSupportedModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSupportedModelsCommandOutput, NonNullable<ListSupportedModelsCommandOutput["ModelSummaries"]>[number]> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListSupportedModelsCommandInput,
  ListSupportedModelsCommandOutput,
  NonNullable<ListSupportedModelsCommandOutput["ModelSummaries"]>[number]
>(WorkSpacesClient, ListSupportedModelsCommand, "NextToken", "NextToken", "MaxResults", "ModelSummaries");
