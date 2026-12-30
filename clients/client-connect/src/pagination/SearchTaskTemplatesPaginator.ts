// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchTaskTemplatesCommand,
  SearchTaskTemplatesCommandInput,
  SearchTaskTemplatesCommandOutput,
} from "../commands/SearchTaskTemplatesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchTaskTemplates: (
  config: ConnectPaginationConfiguration,
  input: SearchTaskTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchTaskTemplatesCommandOutput, NonNullable<SearchTaskTemplatesCommandOutput["TaskTemplates"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchTaskTemplatesCommandInput,
  SearchTaskTemplatesCommandOutput,
  NonNullable<SearchTaskTemplatesCommandOutput["TaskTemplates"]>[number]
>(ConnectClient, SearchTaskTemplatesCommand, "NextToken", "NextToken", "MaxResults", "TaskTemplates");
