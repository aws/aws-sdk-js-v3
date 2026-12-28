// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSystemVersionsCommand,
  ListSystemVersionsCommandInput,
  ListSystemVersionsCommandOutput,
} from "../commands/ListSystemVersionsCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSystemVersions: (
  config: OdbPaginationConfiguration,
  input: ListSystemVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSystemVersionsCommandOutput, NonNullable<ListSystemVersionsCommandOutput["systemVersions"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListSystemVersionsCommandInput,
  ListSystemVersionsCommandOutput,
  NonNullable<ListSystemVersionsCommandOutput["systemVersions"]>[number]
>(OdbClient, ListSystemVersionsCommand, "nextToken", "nextToken", "maxResults", "systemVersions");
