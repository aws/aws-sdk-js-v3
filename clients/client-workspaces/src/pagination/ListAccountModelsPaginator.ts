// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListAccountModelsCommandOutput> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListAccountModelsCommandInput,
  ListAccountModelsCommandOutput
>(WorkSpacesClient, ListAccountModelsCommand, "NextToken", "NextToken", "MaxResults");
