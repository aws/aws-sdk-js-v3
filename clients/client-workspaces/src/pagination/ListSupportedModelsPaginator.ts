// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListSupportedModelsCommandOutput> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListSupportedModelsCommandInput,
  ListSupportedModelsCommandOutput
>(WorkSpacesClient, ListSupportedModelsCommand, "NextToken", "NextToken", "MaxResults");
