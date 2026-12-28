// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkflowTypesCommand,
  ListWorkflowTypesCommandInput,
  ListWorkflowTypesCommandOutput,
} from "../commands/ListWorkflowTypesCommand";
import { SWFClient } from "../SWFClient";
import type { SWFPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkflowTypes: (
  config: SWFPaginationConfiguration,
  input: ListWorkflowTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkflowTypesCommandOutput, NonNullable<ListWorkflowTypesCommandOutput["typeInfos"]>[number]> = createPaginator<
  SWFPaginationConfiguration,
  ListWorkflowTypesCommandInput,
  ListWorkflowTypesCommandOutput,
  NonNullable<ListWorkflowTypesCommandOutput["typeInfos"]>[number]
>(SWFClient, ListWorkflowTypesCommand, "nextPageToken", "nextPageToken", "maximumPageSize", "typeInfos");
