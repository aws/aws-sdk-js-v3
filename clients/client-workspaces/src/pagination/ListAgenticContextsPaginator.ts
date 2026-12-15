// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListAgenticContextsCommand,
  ListAgenticContextsCommandInput,
  ListAgenticContextsCommandOutput,
} from "../commands/ListAgenticContextsCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAgenticContexts: (
  config: WorkSpacesPaginationConfiguration,
  input: ListAgenticContextsCommandInput,
  ...rest: any[]
) => Paginator<ListAgenticContextsCommandOutput> = createPaginator<
  WorkSpacesPaginationConfiguration,
  ListAgenticContextsCommandInput,
  ListAgenticContextsCommandOutput
>(WorkSpacesClient, ListAgenticContextsCommand, "NextToken", "NextToken", "MaxResults");
