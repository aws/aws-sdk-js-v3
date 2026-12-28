// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListChangeSetsCommandOutput, NonNullable<ListChangeSetsCommandOutput["items"]>[number]> = createPaginator<
  ContextPaginationConfiguration,
  ListChangeSetsCommandInput,
  ListChangeSetsCommandOutput,
  NonNullable<ListChangeSetsCommandOutput["items"]>[number]
>(ContextClient, ListChangeSetsCommand, "nextToken", "nextToken", "maxResults", "items");
