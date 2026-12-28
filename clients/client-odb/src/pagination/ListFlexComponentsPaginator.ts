// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFlexComponentsCommand,
  ListFlexComponentsCommandInput,
  ListFlexComponentsCommandOutput,
} from "../commands/ListFlexComponentsCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFlexComponents: (
  config: OdbPaginationConfiguration,
  input: ListFlexComponentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFlexComponentsCommandOutput, NonNullable<ListFlexComponentsCommandOutput["flexComponents"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListFlexComponentsCommandInput,
  ListFlexComponentsCommandOutput,
  NonNullable<ListFlexComponentsCommandOutput["flexComponents"]>[number]
>(OdbClient, ListFlexComponentsCommand, "nextToken", "nextToken", "maxResults", "flexComponents");
