// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListChangeSetsCommand,
  ListChangeSetsCommandInput,
  ListChangeSetsCommandOutput,
} from "../commands/ListChangeSetsCommand";
import { ContextClient } from "../ContextClient";
import type { ContextPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChangeSets: (
  config: ContextPaginationConfiguration,
  input: ListChangeSetsCommandInput,
  ...rest: any[]
) => Paginator<ListChangeSetsCommandOutput> = createPaginator<
  ContextPaginationConfiguration,
  ListChangeSetsCommandInput,
  ListChangeSetsCommandOutput
>(ContextClient, ListChangeSetsCommand, "nextToken", "nextToken", "maxResults");
